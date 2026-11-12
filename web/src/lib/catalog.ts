import type { CatalogFilters, SourceRecord } from "@/lib/types";
import { canDisplayAsVerified } from "@/lib/verification";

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

export function searchSources(
  sources: SourceRecord[],
  filters: CatalogFilters = {},
): { results: SourceRecord[]; total: number } {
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

export function publicLabel(s: SourceRecord): string {
  if (s.recordKind === "sample") return "Sample listing";
  if (s.recordKind === "verified" && canDisplayAsVerified(s)) return "Verified";
  if (s.recordKind === "verified") return "Unverified";
  return "Unverified";
}
