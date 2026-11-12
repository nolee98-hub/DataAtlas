import { createDb, type DbHandle } from "@/db/client";
import {
  createCatalogRepository,
  type CatalogRepository,
} from "@/lib/catalog-repository";
import {
  createEvaluationRepository,
  type EvaluationRepository,
  type StoredEvaluationRun,
} from "@/lib/evaluation-repository";
import type { SourceRecord } from "@/lib/types";
import { SAMPLE_SOURCES } from "@/data/sample-sources";

let handlePromise: Promise<DbHandle> | null = null;
let repoPromise: Promise<CatalogRepository> | null = null;
let evalRepoPromise: Promise<EvaluationRepository> | null = null;

function getHandle() {
  if (!handlePromise) {
    handlePromise = createDb();
  }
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

/**
 * Load catalog sources from the database.
 * Falls back to in-module sample seeds only if the DB is empty or unreachable,
 * and logs clearly so we never silently pretend DB mode is active.
 */
export async function listCatalogSources(): Promise<{
  sources: SourceRecord[];
  source: "database" | "sample-fallback";
}> {
  try {
    const repo = await getRepo();
    const sources = await repo.listSources();
    if (sources.length === 0) {
      console.warn(
        "[catalog] database returned 0 sources — using sample-fallback. Run: npm run db:setup",
      );
      return { sources: SAMPLE_SOURCES, source: "sample-fallback" };
    }
    return { sources, source: "database" };
  } catch (err) {
    console.warn("[catalog] database unavailable — using sample-fallback", err);
    return { sources: SAMPLE_SOURCES, source: "sample-fallback" };
  }
}

export async function getCatalogSource(
  id: string,
): Promise<{ source: SourceRecord | undefined; from: "database" | "sample-fallback" }> {
  try {
    const repo = await getRepo();
    const found = await repo.getSourceById(id);
    if (found) return { source: found, from: "database" };
    // DB connected but id missing — do not invent; check fallback only for local empty DB cases
    const all = await repo.listSources();
    if (all.length === 0) {
      return {
        source: SAMPLE_SOURCES.find((s) => s.id === id),
        from: "sample-fallback",
      };
    }
    return { source: undefined, from: "database" };
  } catch {
    return {
      source: SAMPLE_SOURCES.find((s) => s.id === id),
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
