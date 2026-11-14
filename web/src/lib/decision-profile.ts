import type { SourceRecord } from "@/lib/types";

export type DecisionFieldTone = "ok" | "warn" | "neutral";
export type DecisionFieldSurface = "card" | "detail";

export type DecisionField = {
  id: string;
  label: string;
  value: string;
  href?: string;
  tone?: DecisionFieldTone;
};

export type DecisionFieldChips = {
  appSuccess?: string;
  required?: string;
  format?: string;
  checked?: string;
};

/** Catalog view may carry ledger checked time for curated rows. */
export type DecisionSource = SourceRecord & {
  evaluationCheckedAt?: string | null;
};

type BuiltField = {
  value: string;
  href?: string;
  tone?: DecisionFieldTone;
};

type FieldSpec = {
  id: string;
  label: string;
  surfaces: readonly DecisionFieldSurface[];
  build: (source: DecisionSource) => BuiltField | null;
};

function filled(value: string | undefined | null): string | undefined {
  const text = value?.trim();
  return text ? text : undefined;
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function hrefIfHttp(value: string | undefined): string | undefined {
  return value && isHttpUrl(value) ? value : undefined;
}

function unknown(): BuiltField {
  return { value: "Unknown", tone: "warn" };
}

function textOrUnknown(value: string | undefined | null): BuiltField {
  const text = filled(value);
  return text ? { value: text } : unknown();
}

function textOrSkip(value: string | undefined): BuiltField | null {
  const text = filled(value);
  return text ? { value: text } : null;
}

function docsField(source: DecisionSource): BuiltField {
  const url = filled(source.docsUrl);
  if (!url) return unknown();
  const href = hrefIfHttp(url);
  return href ? { value: url, href } : { value: url, tone: "warn" };
}

function licenceField(source: DecisionSource): BuiltField {
  const notes = filled(source.licenceNotes);
  const rawUrl = filled(source.licenceUrl);
  const href = hrefIfHttp(rawUrl);
  if (!notes && !rawUrl) return { value: "Licence unknown", tone: "warn" };
  if (notes && href) return { value: notes, href };
  if (notes) return { value: notes };
  if (href) return { value: "Licence terms on publisher page", href };
  return { value: "Licence unknown", tone: "warn" };
}

function evidenceField(source: DecisionSource): BuiltField {
  if (source.recordKind === "curated") {
    const ledger = filled(source.evaluationCheckedAt);
    if (ledger) return { value: ledger };
    return { value: "No ledger evaluation", tone: "warn" };
  }
  return textOrUnknown(source.evalLastChecked);
}

const FIELD_SPECS: readonly FieldSpec[] = [
  {
    id: "howToStart",
    label: "How to start",
    surfaces: ["card"],
    build: (source) => textOrSkip(source.howToStart),
  },
  {
    id: "accessClarity",
    label: "Access clarity",
    surfaces: ["card", "detail"],
    build: (source) => textOrUnknown(source.accessClarity),
  },
  {
    id: "docsClarity",
    label: "Docs clarity",
    surfaces: ["card", "detail"],
    build: (source) => textOrUnknown(source.docsClarity),
  },
  {
    id: "docs",
    label: "Publisher docs",
    surfaces: ["detail"],
    build: docsField,
  },
  {
    id: "licence",
    label: "Licence",
    surfaces: ["card", "detail"],
    build: licenceField,
  },
  {
    id: "coverage",
    label: "Coverage",
    surfaces: ["card", "detail"],
    build: (source) => textOrUnknown(source.coverage),
  },
  {
    id: "freshnessEvidence",
    label: "Freshness evidence",
    surfaces: ["detail"],
    build: (source) => textOrUnknown(source.evalFreshnessEvidence),
  },
  {
    id: "evidence",
    label: "Evidence",
    // Card already shows Checked from the ledger strip; keep Evidence on detail only.
    surfaces: ["detail"],
    build: evidenceField,
  },
  {
    id: "knownFailure",
    label: "Known failure",
    surfaces: ["detail"],
    build: (source) => {
      const text = filled(source.knownFailure);
      return text ? { value: text, tone: "warn" } : null;
    },
  },
];

const CHIP_SPECS: readonly { id: keyof DecisionFieldChips; label: string }[] = [
  { id: "appSuccess", label: "App success" },
  { id: "required", label: "Required" },
  { id: "format", label: "Format" },
  { id: "checked", label: "Checked" },
];

function withoutHref(field: DecisionField): DecisionField {
  if (field.href === undefined) return field;
  const copy = { ...field };
  delete copy.href;
  return copy;
}

/** Sample fixtures are not recorded publisher evidence. */
export function evaluationSectionTitle(recordKind: string): string {
  if (recordKind === "sample") return "Access Evaluation · sample fixture";
  return "Access Evaluation · recorded evidence";
}

export function decisionFields(
  source: DecisionSource,
  surface: DecisionFieldSurface,
  chips?: DecisionFieldChips,
): DecisionField[] {
  const fields: DecisionField[] = [];

  for (const spec of FIELD_SPECS) {
    if (!spec.surfaces.includes(surface)) continue;
    const built = spec.build(source);
    if (!built) continue;
    fields.push({ id: spec.id, label: spec.label, ...built });
  }

  if (chips) {
    for (const chip of CHIP_SPECS) {
      const text = filled(chips[chip.id]);
      if (!text) continue;
      fields.push({ id: chip.id, label: chip.label, value: text });
    }
  }

  if (surface === "card") return fields.map(withoutHref);
  return fields;
}
