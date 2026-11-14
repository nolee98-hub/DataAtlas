import type { SourceRecord } from "@/lib/types";

export type ConnectQueryParam = {
  name: string;
  value: string;
  required: boolean | null;
};

export type ConnectStripModel = {
  method: string | null;
  exampleUrl: string | null;
  baseUrl: string | null;
  queryParams: ConnectQueryParam[];
  auth: string;
  format: string;
  coverage: string;
  freshnessEvidence: string | null;
  freshnessLabel: string | null;
};

const METHOD_PREFIX = /^(GET|POST|PUT|PATCH|DELETE)\s+/i;
const METHOD_TOKEN = /\b(GET|POST|PUT|PATCH|DELETE)\b/;

function filled(value: string | null | undefined): string | null {
  const text = value?.trim();
  return text ? text : null;
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasParamName(text: string, name: string): boolean {
  const pattern = new RegExp(
    `(?<![A-Za-z0-9_])${escapeRegExp(name)}(?![A-Za-z0-9_])`,
    "i",
  );
  return pattern.test(text);
}

function segmentStatus(
  segment: string,
): "required" | "optional" | "not-required" | "bare" {
  if (/\bnot\s+required\b/i.test(segment)) return "not-required";
  if (/\boptional\b/i.test(segment)) return "optional";
  if (/\brequired\b/i.test(segment)) return "required";
  return "bare";
}

// True only when the note names that param as required.
// Optional, negated, or unclear notes stay null so the UI does not say required.
function paramRequired(name: string, evidence: string): boolean | null {
  const text = evidence.trim();
  if (!text || !hasParamName(text, name)) return null;

  const clauses = text.split(/[;\n]+|(?<=\.)\s+/);
  for (const clause of clauses) {
    if (!hasParamName(clause, name)) continue;
    const optional = /\boptional\b/i.test(clause);
    const negated = /\bnot\s+required\b/i.test(clause);
    const required = /\brequired\b/i.test(clause);
    if (!required) continue;
    if (!optional && !negated) return true;

    const segments = clause.split(",");
    const index = segments.findIndex((segment) => hasParamName(segment, name));
    if (index < 0) continue;
    const own = segmentStatus(segments[index] ?? "");
    if (own === "required") return true;
    if (own === "optional" || own === "not-required") return null;

    for (let i = index + 1; i < segments.length; i++) {
      const status = segmentStatus(segments[i] ?? "");
      if (status === "bare") continue;
      return status === "required" ? true : null;
    }
  }

  return null;
}

function methodFromProse(texts: string[]): string | null {
  for (const text of texts) {
    const match = text.match(METHOD_TOKEN);
    if (match?.[1]) return match[1];
  }
  return null;
}

function splitEndpoint(sample: string): {
  prefixMethod: string | null;
  raw: string;
} {
  const trimmed = sample.trim();
  const match = trimmed.match(METHOD_PREFIX);
  if (!match?.[1]) return { prefixMethod: null, raw: trimmed };
  return {
    prefixMethod: match[1].toUpperCase(),
    raw: trimmed.slice(match[0].length).trim(),
  };
}

export function buildConnectStrip(source: SourceRecord): ConnectStripModel {
  const { prefixMethod, raw } = splitEndpoint(source.endpointSample);
  const parsed = isHttpUrl(raw) ? new URL(raw) : null;
  const exampleUrl = parsed
    ? `${parsed.origin}${parsed.pathname}${parsed.search}`
    : null;
  const baseUrl = parsed ? `${parsed.origin}${parsed.pathname}` : null;
  const queryParams: ConnectQueryParam[] = [];

  if (parsed) {
    for (const [name, value] of parsed.searchParams) {
      queryParams.push({
        name,
        value,
        required: paramRequired(name, source.evalRequiredParams),
      });
    }
  }

  return {
    method:
      prefixMethod ??
      methodFromProse([
        source.accessClarity,
        source.howToStart,
        source.connectionGuide,
      ]),
    exampleUrl,
    baseUrl,
    queryParams,
    auth: source.auth,
    format: source.format,
    coverage: source.coverage,
    freshnessEvidence: filled(source.evalFreshnessEvidence),
    freshnessLabel: filled(source.freshness),
  };
}
