import { z } from "zod";

export const TrustStatusSchema = z.enum([
  "SAMPLE",
  "OBSERVED",
  "VERIFIED",
  "STALE",
  "UNPUBLISHED",
]);
export type TrustStatus = z.infer<typeof TrustStatusSchema>;

export const FreshnessClassSchema = z.enum(["realtime", "periodic"]);
export type FreshnessClass = z.infer<typeof FreshnessClassSchema>;

const DAY_MS = 24 * 60 * 60 * 1000;

export function ttlMs(freshnessClass: FreshnessClass): number {
  return freshnessClass === "realtime" ? 30 * DAY_MS : 90 * DAY_MS;
}

export function freshUntil(
  checkedAt: Date,
  freshnessClass: FreshnessClass,
): Date {
  return new Date(checkedAt.getTime() + ttlMs(freshnessClass));
}

export type EvalRunForTrust = {
  id: string;
  sourceId: string;
  recordKind: string;
  responseSummary: string;
  ruleVersion: string;
  dimensions: unknown;
  explanation: unknown;
  evaluatedAt: Date;
  overallStatus?: string;
};

export type CheckForTrust = {
  id: string;
  sourceId: string;
  result: string;
  evaluationRunId: string | null;
  freshUntil: Date | null;
  freshnessClass: string | null;
  checkedAt: Date;
  createdAt: Date;
  docsUrlSnapshot?: string | null;
  licenceUrlSnapshot?: string | null;
};

export type SourceForTrust = {
  id: string;
  recordKind: string;
  docsUrl?: string | null;
  licenceUrl?: string | null;
};

export function isValidEvaluationRow(run: EvalRunForTrust): boolean {
  if (!run.responseSummary?.trim()) return false;
  if (!run.ruleVersion?.trim()) return false;
  if (run.dimensions == null || run.explanation == null) return false;
  if (!(run.evaluatedAt instanceof Date) || Number.isNaN(run.evaluatedAt.getTime())) {
    return false;
  }
  return true;
}

export function runReusableForCheck(input: {
  evaluatedAt: Date;
  checkedAt: Date;
  freshnessClass: FreshnessClass;
}): boolean {
  const half = ttlMs(input.freshnessClass) / 2;
  return input.evaluatedAt.getTime() >= input.checkedAt.getTime() - half;
}

function orderKey(a: CheckForTrust, b: CheckForTrust): number {
  const c = b.checkedAt.getTime() - a.checkedAt.getTime();
  if (c !== 0) return c;
  const d = b.createdAt.getTime() - a.createdAt.getTime();
  if (d !== 0) return d;
  return b.id < a.id ? -1 : b.id > a.id ? 1 : 0;
}

export function snapshotsMatchLiveSource(
  check: CheckForTrust,
  source: SourceForTrust,
): boolean {
  const liveDocs = source.docsUrl ?? "";
  const liveLicence = source.licenceUrl ?? "";
  const snapDocs = check.docsUrlSnapshot ?? "";
  const snapLicence = check.licenceUrlSnapshot ?? "";
  return liveDocs === snapDocs && liveLicence === snapLicence;
}

export function selectRepresentativeCheck(
  checks: CheckForTrust[],
  now: Date,
): CheckForTrust | undefined {
  const fresh = checks
    .filter(
      (c) =>
        c.result === "complete" &&
        c.freshUntil != null &&
        now.getTime() <= c.freshUntil.getTime(),
    )
    .sort(orderKey);
  return fresh[0];
}

export function deriveTrustStatus(input: {
  source: SourceForTrust;
  checks: CheckForTrust[];
  runs: EvalRunForTrust[];
  now: Date;
}): TrustStatus {
  if (input.source.recordKind === "sample") return "SAMPLE";

  const validRuns = input.runs.filter(
    (r) => r.recordKind !== "sample" && isValidEvaluationRow(r),
  );
  const validById = new Map(validRuns.map((r) => [r.id, r]));

  const complete = input.checks.filter((c) => {
    if (c.result !== "complete") return false;
    if (!c.evaluationRunId || !c.freshUntil || !c.freshnessClass) return false;
    if (!validById.has(c.evaluationRunId)) return false;
    return true;
  });

  // O5 / F16 Alt A: in-window set → representative → then snapshot match.
  const representative = selectRepresentativeCheck(complete, input.now);
  if (representative) {
    if (snapshotsMatchLiveSource(representative, input.source)) {
      return "VERIFIED";
    }
    return "STALE";
  }

  if (complete.length > 0) return "STALE";

  if (validRuns.length > 0) return "OBSERVED";

  return "UNPUBLISHED";
}
