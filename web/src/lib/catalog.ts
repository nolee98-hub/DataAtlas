import type { CatalogFilters, SourceRecord } from "@/lib/types";
import type { TrustStatus } from "@/lib/trust/derive";

const STOP = new Set([
  "in",
  "for",
  "the",
  "a",
  "an",
  "of",
  "to",
  "with",
  "and",
  "by",
]);

function tokens(q: string): string[] {
  return q
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t && !STOP.has(t));
}

function haystack(s: SourceRecord): string {
  return [
    s.name,
    s.provider,
    s.country,
    s.category,
    s.description,
    s.use,
    s.howToStart,
    s.accessClarity,
    s.docsClarity,
    s.evalAppSuccess,
    s.evalRequiredParams,
    s.evalFormatCheck,
    s.price,
    s.access,
    "api",
    "apis",
    "data",
    "source",
    ...s.tags,
  ]
    .join(" ")
    .toLowerCase();
}

export function searchSources<T extends SourceRecord>(
  sources: T[],
  filters: CatalogFilters = {},
): { results: T[]; total: number } {
  const terms = tokens(filters.q ?? "");
  const regions = filters.regions ?? [];
  const categories = filters.categories ?? [];
  const access = filters.access ?? [];
  const limit = filters.limit ?? 5;

  let arr = sources.filter((s) => {
    if (filters.sampleOnly && s.recordKind !== "sample") return false;
    if (regions.length && !regions.includes(s.region)) return false;
    if (categories.length && !categories.includes(s.category)) return false;
    if (access.length && !access.includes(s.access)) return false;
    if (terms.length && !terms.every((term) => haystack(s).includes(term))) {
      return false;
    }
    return true;
  });

  const total = arr.length;
  arr = arr.slice(0, Math.max(0, limit));
  return { results: arr, total };
}

export function getSourceById(
  sources: SourceRecord[],
  id: string,
): SourceRecord | undefined {
  return sources.find((s) => s.id === id);
}

export function isVerificationSuspended(s: SourceRecord): boolean {
  return Boolean(s.verificationSuspendedAt);
}

export type PublicStatusLabels = {
  sample: string;
  suspended: string;
  verified: string;
  stale: string;
  observed: string;
  unpublished: string;
};

const ENGLISH_STATUS: PublicStatusLabels = {
  sample: "Sample listing",
  suspended: "Verification suspended",
  verified: "Verified",
  stale: "Stale",
  observed: "Observed",
  unpublished: "Unpublished",
};

export function publicLabel(
  s: SourceRecord,
  trustStatus?: TrustStatus,
  labels: PublicStatusLabels = ENGLISH_STATUS,
): string {
  if (s.recordKind === "sample") return labels.sample;
  // O1 Shape B — never present a Verified claim while suspended.
  if (isVerificationSuspended(s)) return labels.suspended;
  const trust = trustStatus ?? "UNPUBLISHED";
  if (trust === "VERIFIED") return labels.verified;
  if (trust === "STALE") return labels.stale;
  if (trust === "OBSERVED") return labels.observed;
  return labels.unpublished;
}

/** Public discovery list: samples + published VERIFIED only (O3 D2 list side). */
export function isPublicCatalogEntry(
  s: SourceRecord & { trustStatus: TrustStatus },
): boolean {
  if (s.recordKind === "sample") return true;
  if (isVerificationSuspended(s)) return false;
  return s.published === true && s.trustStatus === "VERIFIED";
}

/**
 * Known detail URL access (O3 D2 + O1 Shape B).
 * STALE detail allowed when published; suspended curated detail allowed.
 * Never implies Verified badge (use publicLabel).
 */
export function isDetailAccessible(
  s: SourceRecord & { trustStatus: TrustStatus },
): boolean {
  if (s.recordKind === "sample") return true;
  if (isVerificationSuspended(s)) return true;
  if (s.published !== true) return false;
  return s.trustStatus === "VERIFIED" || s.trustStatus === "STALE";
}

export function shortlistResultsCopy(
  results: Array<SourceRecord & { trustStatus: TrustStatus }>,
): { sectionBlurb: string; heroCaveat: string } {
  const hasCuratedVerified = results.some(
    (r) =>
      r.recordKind === "curated" &&
      r.trustStatus === "VERIFIED" &&
      !isVerificationSuspended(r),
  );
  if (!hasCuratedVerified) {
    return {
      sectionBlurb:
        "Compare required params, application success, format integrity, and freshness evidence — all sample labels.",
      heroCaveat:
        "It does not call live APIs or verify publishers.",
    };
  }
  return {
    sectionBlurb:
      "Sample listings stay labelled Sample. Curated sources show Trust separately from Access Evaluation chips.",
    heroCaveat:
      "Verified means recorded docs and a local BYOK observation in window — not a live publisher guarantee.",
  };
}

/** F18 E2: map ledger overallStatus to chip text (no static PASS substitute). */
export function ledgerAppSuccessChip(
  source: SourceRecord & {
    evaluationOverall?: string | null;
  },
): { text: string; comparable: boolean } {
  if (source.recordKind === "sample") {
    return { text: source.evalAppSuccess, comparable: false };
  }
  const overall = source.evaluationOverall?.trim();
  if (!overall) {
    return {
      text: "No ledger evaluation",
      comparable: false,
    };
  }
  return { text: overall, comparable: true };
}

export function ledgerRequiredChip(
  source: SourceRecord & { evaluationRequired?: string | null },
): string {
  if (source.recordKind === "sample") return source.evalRequiredParams;
  return source.evaluationRequired?.trim() || "No ledger evaluation";
}

export function ledgerFormatChip(
  source: SourceRecord & { evaluationFormat?: string | null },
): string {
  if (source.recordKind === "sample") return source.evalFormatCheck;
  return source.evaluationFormat?.trim() || "No ledger evaluation";
}

export function ledgerCheckedChip(
  source: SourceRecord & { evaluationCheckedAt?: string | null },
): string {
  if (source.recordKind === "sample") return source.evalLastChecked;
  return source.evaluationCheckedAt?.trim() || "No ledger evaluation";
}
