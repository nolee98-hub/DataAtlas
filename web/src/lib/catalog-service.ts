import { eq } from "drizzle-orm";
import { createDb, type DbHandle } from "@/db/client";
import * as schema from "@/db/schema";
import {
  createCatalogRepository,
  type CatalogRepository,
} from "@/lib/catalog-repository";
import { isDetailAccessible, isPublicCatalogEntry } from "@/lib/catalog";
import {
  createEvaluationRepository,
  type EvaluationRepository,
  type StoredEvaluationRun,
} from "@/lib/evaluation-repository";
import {
  createVerificationRepository,
  type VerificationRepository,
} from "@/lib/verification-repository";
import {
  deriveTrustStatus,
  type CheckForTrust,
  type EvalRunForTrust,
  type TrustStatus,
} from "@/lib/trust/derive";
import type { CatalogSourceView, SourceRecord } from "@/lib/types";
import { SAMPLE_SOURCES } from "@/data/sample-sources";

let handlePromise: Promise<DbHandle> | null = null;
let repoPromise: Promise<CatalogRepository> | null = null;
let evalRepoPromise: Promise<EvaluationRepository> | null = null;
let verifyRepoPromise: Promise<VerificationRepository> | null = null;

function getHandle() {
  if (!handlePromise) handlePromise = createDb();
  return handlePromise;
}

function getRepo() {
  if (!repoPromise) {
    repoPromise = getHandle().then((h) => createCatalogRepository(h.db));
  }
  return repoPromise;
}

function getEvalRepo() {
  if (!evalRepoPromise) {
    evalRepoPromise = getHandle().then((h) => createEvaluationRepository(h.db));
  }
  return evalRepoPromise;
}

function getVerifyRepo() {
  if (!verifyRepoPromise) {
    verifyRepoPromise = getHandle().then((h) =>
      createVerificationRepository(h.db),
    );
  }
  return verifyRepoPromise;
}

async function attachTrust(
  source: SourceRecord,
  db: Awaited<ReturnType<typeof getHandle>>["db"],
): Promise<CatalogSourceView> {
  if (source.recordKind === "sample") {
    return { ...source, trustStatus: "SAMPLE" };
  }

  const runs = await db
    .select()
    .from(schema.evaluationRuns)
    .where(eq(schema.evaluationRuns.sourceId, source.id));
  const checks = await db
    .select()
    .from(schema.verificationChecks)
    .where(eq(schema.verificationChecks.sourceId, source.id));

  const runInputs: EvalRunForTrust[] = runs.map((r) => ({
    id: r.id,
    sourceId: r.sourceId,
    recordKind: r.recordKind,
    responseSummary: r.responseSummary,
    ruleVersion: r.ruleVersion,
    dimensions: r.dimensions,
    explanation: r.explanation,
    evaluatedAt: r.evaluatedAt,
    overallStatus: r.overallStatus,
  }));
  const checkInputs: CheckForTrust[] = checks.map((c) => ({
    id: c.id,
    sourceId: c.sourceId,
    result: c.result,
    evaluationRunId: c.evaluationRunId,
    freshUntil: c.freshUntil,
    freshnessClass: c.freshnessClass,
    checkedAt: c.checkedAt,
    createdAt: c.createdAt ?? c.checkedAt,
    docsUrlSnapshot: c.docsUrlSnapshot,
    licenceUrlSnapshot: c.licenceUrlSnapshot,
  }));

  const trustStatus: TrustStatus = deriveTrustStatus({
    source: {
      id: source.id,
      recordKind: source.recordKind,
      docsUrl: source.docsUrl,
      licenceUrl: source.licenceUrl,
    },
    checks: checkInputs,
    runs: runInputs,
    now: new Date(),
  });

  const curatedRuns = runs
    .filter((r) => r.recordKind === "curated")
    .sort(
      (a, b) => b.evaluatedAt.getTime() - a.evaluatedAt.getTime(),
    );
  const latest = curatedRuns[0];
  const dims = (latest?.dimensions ?? {}) as Record<
    string,
    { status?: string; observed?: string } | undefined
  >;
  const evaluationOverall = latest?.overallStatus ?? null;
  const evaluationRequired = dims.requiredParams?.status
    ? `${dims.requiredParams.status}${dims.requiredParams.observed ? ` · ${dims.requiredParams.observed}` : ""}`
    : null;
  const evaluationFormat = dims.format?.status
    ? `${dims.format.status}${dims.format.observed ? ` · ${dims.format.observed}` : ""}`
    : null;
  const evaluationCheckedAt = latest?.evaluatedAt
    ? latest.evaluatedAt.toISOString()
    : null;

  return {
    ...source,
    trustStatus,
    evaluationOverall,
    evaluationRequired,
    evaluationFormat,
    evaluationCheckedAt,
  };
}

export async function listCatalogSources(): Promise<{
  sources: CatalogSourceView[];
  source: "database" | "sample-fallback";
}> {
  try {
    const handle = await getHandle();
    const repo = await getRepo();
    const sources = await repo.listSources();
    if (sources.length === 0) {
      console.warn(
        "[catalog] database returned 0 sources — using sample-fallback. Run: npm run db:setup",
      );
      return {
        sources: SAMPLE_SOURCES.map((s) => ({
          ...s,
          trustStatus: "SAMPLE" as const,
        })),
        source: "sample-fallback",
      };
    }
    const withTrust = await Promise.all(
      sources.map((s) => attachTrust(s, handle.db)),
    );
    return {
      sources: withTrust.filter(isPublicCatalogEntry),
      source: "database",
    };
  } catch (err) {
    console.warn("[catalog] database unavailable — using sample-fallback", err);
    return {
      sources: SAMPLE_SOURCES.map((s) => ({
        ...s,
        trustStatus: "SAMPLE" as const,
      })),
      source: "sample-fallback",
    };
  }
}

export async function getCatalogSource(id: string): Promise<{
  source: CatalogSourceView | undefined;
  from: "database" | "sample-fallback";
}> {
  try {
    const handle = await getHandle();
    const repo = await getRepo();
    const found = await repo.getSourceById(id);
    if (found) {
      const view = await attachTrust(found, handle.db);
      if (!isDetailAccessible(view)) {
        return { source: undefined, from: "database" };
      }
      return { source: view, from: "database" };
    }
    const all = await repo.listSources();
    if (all.length === 0) {
      const sample = SAMPLE_SOURCES.find((s) => s.id === id);
      return {
        source: sample
          ? { ...sample, trustStatus: "SAMPLE" as const }
          : undefined,
        from: "sample-fallback",
      };
    }
    return { source: undefined, from: "database" };
  } catch {
    const sample = SAMPLE_SOURCES.find((s) => s.id === id);
    return {
      source: sample
        ? { ...sample, trustStatus: "SAMPLE" as const }
        : undefined,
      from: "sample-fallback",
    };
  }
}

export async function getSourceEvaluations(
  sourceId: string,
): Promise<StoredEvaluationRun[]> {
  try {
    const repo = await getEvalRepo();
    return await repo.listForSource(sourceId);
  } catch (err) {
    console.warn("[catalog] evaluation runs unavailable", err);
    return [];
  }
}

export async function getSourceVerificationChecks(sourceId: string) {
  try {
    const repo = await getVerifyRepo();
    return await repo.listForSource(sourceId);
  } catch (err) {
    console.warn("[catalog] verification checks unavailable", err);
    return [];
  }
}
