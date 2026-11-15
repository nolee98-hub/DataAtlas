import { fieldLabel } from "@/i18n/field-label";
import { localePath, type Locale } from "@/i18n/locales";
import { fill, type Messages } from "@/i18n/messages";
import {
  isVerificationSuspended,
  ledgerAppSuccessChip,
  ledgerCheckedChip,
  ledgerFormatChip,
  ledgerRequiredChip,
  publicLabel,
} from "@/lib/catalog";
import { decisionFields } from "@/lib/decision-profile";
import type { AccessModel, CatalogSourceView } from "@/lib/types";

export const DISCOVER_FIELDS = {
  q: "q",
  region: "region",
  category: "category",
  access: "access",
} as const;

export const SHORTLIST_CAP = 5;

const SUGGESTIONS = [
  "Hong Kong open district data",
  "Hong Kong transport arrivals",
  "Population data for Japan",
  "Singapore",
] as const;

const REGIONS = ["Southeast Asia", "East Asia", "South Asia"] as const;

const CATEGORIES = [
  "Public data",
  "Mobility",
  "Commerce",
  "Climate",
  "Business",
] as const;

const ACCESS_OPTIONS = ["Open", "Key", "Commercial"] as const;

const WARN_CHIP = /Fail|Partial|Unknown|No ledger|NOT_TESTED/i;

export type DiscoverQuery = {
  q: string;
  regions: readonly string[];
  categories: readonly string[];
  access: readonly AccessModel[];
};

export type EvalTone = "ok" | "warn" | "neutral";

export type EvalCell = {
  id: "app" | "required" | "format" | "checked";
  label: string;
  value: string;
  tone: EvalTone;
};

export type DiscoverLedger = readonly [
  EvalCell & { id: "app" },
  EvalCell & { id: "required" },
  EvalCell & { id: "format" },
  EvalCell & { id: "checked" },
];

export type DecisionChip = {
  id: string;
  label: string;
  value: string;
  tone: EvalTone;
};

export type DiscoverMark = "sample" | "verified" | "suspended" | "other";

export type DiscoverRow = {
  id: string;
  href: string;
  name: string;
  use: string;
  provider: string;
  country: string;
  category: string;
  accessLabel: string;
  accessTone: "open" | "key" | "commercial";
  icon: string;
  truthLabel: string;
  mark: DiscoverMark;
  evalAria: string;
  cells: DiscoverLedger;
  extras: readonly DecisionChip[];
};

export type DiscoverFilterOption = {
  value: string;
  label: string;
  checked: boolean;
};

export type DiscoverFilterGroup = {
  name: (typeof DISCOVER_FIELDS)[keyof typeof DISCOVER_FIELDS];
  title: string;
  options: readonly DiscoverFilterOption[];
};

export type DiscoverInstrument = {
  needLine: string;
  search: {
    action: string;
    qName: typeof DISCOVER_FIELDS.q;
    q: string;
    placeholder: string;
    aria: string;
    submit: string;
    tryLabel: string;
    suggestions: readonly { label: string; href: string }[];
  };
  filters: {
    action: string;
    hiddenQueryName: typeof DISCOVER_FIELDS.q;
    hiddenQuery: string;
    toggle: string;
    apply: string;
    groups: readonly [
      DiscoverFilterGroup & { name: typeof DISCOVER_FIELDS.region },
      DiscoverFilterGroup & { name: typeof DISCOVER_FIELDS.category },
      DiscoverFilterGroup & { name: typeof DISCOVER_FIELDS.access },
    ];
  };
};

export type DiscoverColumnHeader = {
  id: "required" | "format" | "checked";
  label: string;
};

export type DiscoverStage =
  | {
      kind: "shortlist";
      title: string;
      blurb: string;
      caveat: string;
      countLabel: string;
      scope: string;
      capNote: string | null;
      trustNote: string;
      columnHeaders: readonly [
        DiscoverColumnHeader & { id: "required" },
        DiscoverColumnHeader & { id: "format" },
        DiscoverColumnHeader & { id: "checked" },
      ];
      rows: readonly [DiscoverRow, ...DiscoverRow[]];
      footerNote: string;
    }
  | {
      kind: "empty";
      title: string;
      blurb: string;
      caveat: string;
      countLabel: string;
      scope: string;
      trustNote: string;
      emptyTitle: string;
      emptyBody: string;
      footerNote: string;
    };

export type DiscoverOrigin = {
  prefix: string;
  modeLabel: string;
  note: string;
};

export type DiscoverPageModel = {
  locale: Locale;
  origin: DiscoverOrigin;
  instrument: DiscoverInstrument;
  stage: DiscoverStage;
};

function one(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function many(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return (Array.isArray(value) ? value : [value]).filter(Boolean);
}

function isAccess(value: string): value is AccessModel {
  return (ACCESS_OPTIONS as readonly string[]).includes(value);
}

export function readDiscoverQuery(
  searchParams: Record<string, string | string[] | undefined>,
): DiscoverQuery {
  return {
    q: one(searchParams[DISCOVER_FIELDS.q]),
    regions: many(searchParams[DISCOVER_FIELDS.region]),
    categories: many(searchParams[DISCOVER_FIELDS.category]),
    access: many(searchParams[DISCOVER_FIELDS.access]).filter(isAccess),
  };
}

function chipTone(text: string): EvalTone {
  return WARN_CHIP.test(text) ? "warn" : "ok";
}

function accessLabel(access: CatalogSourceView["access"], messages: Messages) {
  if (access === "Open") return messages.discover.accessOpen;
  if (access === "Key") return messages.discover.accessKey;
  return messages.discover.accessCommercial;
}

function accessTone(
  access: CatalogSourceView["access"],
): DiscoverRow["accessTone"] {
  if (access === "Open") return "open";
  if (access === "Commercial") return "commercial";
  return "key";
}

function markFor(source: CatalogSourceView): DiscoverMark {
  if (source.recordKind === "sample") return "sample";
  if (isVerificationSuspended(source)) return "suspended";
  if (source.trustStatus === "VERIFIED") return "verified";
  return "other";
}

function ledgerFor(source: CatalogSourceView, messages: Messages): DiscoverLedger {
  const copy = messages.discover;
  const curated = source.recordKind === "curated";
  const app = ledgerAppSuccessChip(source);
  const required = ledgerRequiredChip(source);
  const format = ledgerFormatChip(source);
  const checked = ledgerCheckedChip(source);
  return [
    {
      id: "app",
      label: curated ? copy.evalOverall : copy.evalAppSuccess,
      value: app.text,
      tone: chipTone(app.text),
    },
    {
      id: "required",
      label: copy.evalRequired,
      value: required,
      tone: chipTone(required),
    },
    {
      id: "format",
      label: copy.evalFormat,
      value: format,
      tone: chipTone(format),
    },
    {
      id: "checked",
      label: copy.evalChecked,
      value: checked,
      tone: "neutral",
    },
  ];
}

function rowFor(
  source: CatalogSourceView,
  locale: Locale,
  messages: Messages,
): DiscoverRow {
  const curated = source.recordKind === "curated";
  return {
    id: source.id,
    href: localePath(locale, `/sources/${source.id}`),
    name: source.name,
    use: source.use || source.description,
    provider: source.provider,
    country: source.country,
    category: source.category,
    accessLabel: accessLabel(source.access, messages),
    accessTone: accessTone(source.access),
    icon: source.icon,
    truthLabel: publicLabel(source, source.trustStatus, messages.status),
    mark: markFor(source),
    evalAria: curated
      ? messages.discover.evalAriaLedger
      : messages.discover.evalAriaSample,
    cells: ledgerFor(source, messages),
    extras: decisionFields(source, "card").map((field) => ({
      id: field.id,
      label: fieldLabel(messages, field.id),
      value: field.value,
      tone: field.tone ?? "neutral",
    })),
  };
}

function checkedOptions(
  values: readonly string[],
  selected: readonly string[],
): DiscoverFilterOption[] {
  return values.map((value) => ({
    value,
    label: value,
    checked: selected.includes(value),
  }));
}

export function buildDiscoverPageModel(input: {
  locale: Locale;
  messages: Messages;
  query: DiscoverQuery;
  catalogOrigin: "database" | "sample-fallback";
  results: readonly CatalogSourceView[];
  total: number;
  homeHref: string;
}): DiscoverPageModel {
  const copy = input.messages.discover;
  const listed = input.results.slice(0, SHORTLIST_CAP);
  const rows = listed.map((source) =>
    rowFor(source, input.locale, input.messages),
  );
  const hasCuratedVerified = listed.some(
    (source) =>
      source.recordKind === "curated" &&
      source.trustStatus === "VERIFIED" &&
      !isVerificationSuspended(source),
  );
  const allSample =
    rows.length > 0 && listed.every((source) => source.recordKind === "sample");
  const countLabel =
    input.total > SHORTLIST_CAP
      ? fill(copy.resultsCapped, { total: input.total })
      : fill(rows.length === 1 ? copy.resultsOne : copy.resultsMany, {
          n: rows.length,
        });
  const scope = input.query.q
    ? fill(copy.resultsFor, { query: input.query.q })
    : copy.resultsMatching;
  const blurb = hasCuratedVerified
    ? copy.sectionBlurbMixed
    : copy.sectionBlurbSample;
  const caveat = hasCuratedVerified
    ? copy.heroCaveatVerified
    : copy.heroCaveatSample;
  const trustNote = allSample ? copy.allSample : copy.trustEvalShown;
  const fromDatabase = input.catalogOrigin === "database";

  const instrument: DiscoverInstrument = {
    needLine: copy.heroBody,
    search: {
      action: input.homeHref,
      qName: DISCOVER_FIELDS.q,
      q: input.query.q,
      placeholder: copy.searchPlaceholder,
      aria: copy.searchAria,
      submit: copy.searchButton,
      tryLabel: copy.tryLabel,
      suggestions: SUGGESTIONS.map((label) => ({
        label,
        href: `${input.homeHref}?${DISCOVER_FIELDS.q}=${encodeURIComponent(label)}`,
      })),
    },
    filters: {
      action: input.homeHref,
      hiddenQueryName: DISCOVER_FIELDS.q,
      hiddenQuery: input.query.q,
      toggle: copy.filtersToggle,
      apply: copy.applyFilters,
      groups: [
        {
          name: DISCOVER_FIELDS.region,
          title: copy.filtersRegion,
          options: checkedOptions(REGIONS, input.query.regions),
        },
        {
          name: DISCOVER_FIELDS.category,
          title: copy.filtersCategory,
          options: checkedOptions(CATEGORIES, input.query.categories),
        },
        {
          name: DISCOVER_FIELDS.access,
          title: copy.filtersAccess,
          options: ACCESS_OPTIONS.map((value) => ({
            value,
            label: accessLabel(value, input.messages),
            checked: input.query.access.includes(value),
          })),
        },
      ],
    },
  };

  const origin: DiscoverOrigin = {
    prefix: copy.catalogOrigin,
    modeLabel: fromDatabase ? copy.catalogOriginDb : copy.catalogOriginSample,
    note: fromDatabase ? copy.catalogOriginDbNote : copy.catalogOriginSampleNote,
  };

  const shared = {
    title: copy.shortlistTitle,
    blurb,
    caveat,
    countLabel,
    scope,
    trustNote,
    footerNote: copy.footerNote,
  };

  if (rows.length === 0) {
    return {
      locale: input.locale,
      origin,
      instrument,
      stage: {
        kind: "empty",
        ...shared,
        emptyTitle: copy.emptyTitle,
        emptyBody: copy.emptyBody,
      },
    };
  }

  const [first, ...rest] = rows;
  return {
    locale: input.locale,
    origin,
    instrument,
    stage: {
      kind: "shortlist",
      ...shared,
      capNote: input.total > SHORTLIST_CAP ? copy.resultsCap : null,
      columnHeaders: [
        { id: "required", label: copy.evalRequired },
        { id: "format", label: copy.evalFormat },
        { id: "checked", label: copy.evalChecked },
      ],
      rows: [first, ...rest],
    },
  };
}
