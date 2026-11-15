# Candidate B — ACCESS-EVAL-PRIMARY

Presentation composition only. No application code in this package.

**Job:** An Asia-data builder opens Discover and immediately compares a shortlist on Access Evaluation, then opens a source. Search and filters are the instrument that feeds that board — not a marketing hero above the fold.

**Forced shape:** Shortlist + eval grid is the first-viewport hero. Search sits beside (desktop) or as a compact toolbar (narrow). This is structurally not a search-landing.

---

## Problem

Today’s Discover page (`web/src/app/[locale]/page.tsx`) is a dashboard that postpones the product job. A dark workspace sidebar, crumb, Phase pill, eyebrow, 38px marketing H1, catalog-origin paragraph, and a white search card consume the first viewport. Access Evaluation lives inside dense stacked cards, with per-row `eval-k` labels and the same `publicLabel` shown twice (title chip + `card-right`). Filters compete with the list. The freeze list still holds: GET `q` / `region` / `category` / `access`, 5-cap, ledger chips, truth labels, catalog origin honesty, BYOK footer. The non-obvious part is how to make evaluation the hero without a new search runtime, without two chrome systems, and without restyling Source Detail.

Constraints this sketch must honor:

- `searchSources`, `listCatalogSources`, `decisionFields(..., "card")`, and `publicLabel` stay the data owners.
- `AppShell` is also the Source Detail chrome; Discover may slim it, not fork an unowned second shell.
- Reuse `messages.discover` keys; add keys only if a new copy *structure* appears (this candidate prefers CSS/layout reuse).
- SourceCard is Discover-only today; reshaping it does not break Detail.

---

## Usage (caller's view)

### README — Discover composition after this change

Discover is a **field ledger**, not a landing page.

1. The server still loads the catalog and runs `searchSources` with `limit: 5`.
2. The page does **not** assemble eyebrow → hero → origin → search card → filters → cards in JSX.
3. One builder turns query + results + copy into a `DiscoverPageModel`.
4. One view renders that model: slim catalog chrome, sticky **instrument** (search + filters), and the **stage** (aligned eval shortlist).
5. Clicking a row still goes to `/[locale]/sources/[id]`. Empty and cap copy still come from existing message keys.

Implementers should treat `buildDiscoverPageModel` as the only place that chooses origin wording, sample-vs-mixed blurb, count/cap strings, eval cell order, and “one truth mark per row.” `page.tsx` stays a fetch + handoff.

### Call site 1 — locale home page

```tsx
// web/src/app/[locale]/page.tsx  (target shape, not implemented here)
export default async function HomePage({ params, searchParams }) {
  const locale = /* isLocale or notFound */;
  const messages = getMessages(locale);
  const query = readDiscoverQuery(await searchParams); // q, region[], category[], access[]

  const { sources, source: catalogOrigin } = await listCatalogSources();
  const { results, total } = searchSources(sources, { ...query, limit: 5 });

  const model = buildDiscoverPageModel({
    locale,
    messages,
    query,
    catalogOrigin,
    results,
    total,
    homeHref: localePath(locale, "/"),
  });

  return (
    <AppShell locale={locale} messages={messages} density="catalog">
      <DiscoverView model={model} />
    </AppShell>
  );
}
```

`density="catalog"` is the Discover chrome: brand + origin chip + language. No workspace crumb, no “MVP focus B/C” nav. Detail pages keep the current `density="workspace"` default.

### Call site 2 — tests asserting composition, not catalog math

```tsx
// web/src/app/[locale]/page.test.tsx (or DiscoverView.test.tsx)
it("puts the eval stage in the first composition, not a marketing hero", () => {
  render(/* HomePage with empty searchParams */);
  expect(screen.getByRole("table", { name: /access evaluation/i })).toBeInTheDocument();
  expect(screen.queryByText(messages.common.mvpFocusB)).not.toBeInTheDocument();
  expect(document.querySelector(".hero h1")).toBeNull();
});

it("keeps GET search and the 5-cap", () => {
  // form method=get, names q/region/category/access; cap copy when total > 5
});
```

### Call site 3 — row still owned by catalog helpers

```tsx
// inside buildDiscoverPageModel — the view never calls ledger chips itself
const cells = evalCellsFromSource(source, messages);
// uses ledgerAppSuccessChip / ledgerRequiredChip / ledgerFormatChip /
// ledgerCheckedChip / decisionFields(source, "card") / publicLabel
return { href: localePath(locale, `/sources/${source.id}`), cells, truth: publicLabel(...) };
```

`DiscoverView` maps `model.stage.rows`; it does not re-derive trust or invent verification.

---

## Shape

### Presentation model

One model, one view. Section order is data on the model, not conditionals sprinkled through `page.tsx`.

```ts
// web/src/components/discover/discover-page-model.ts  (sketch)

import type { Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";
import type { AccessModel, CatalogSourceView } from "@/lib/types";

export type DiscoverQuery = {
  q: string;
  regions: string[];
  categories: string[];
  access: AccessModel[];
};

export type EvalTone = "ok" | "warn" | "neutral";

export type EvalCell = {
  id: "app" | "required" | "format" | "checked";
  label: string; // messages.discover.eval*
  value: string;
  tone: EvalTone;
};

export type DecisionChip = {
  id: string;
  label: string;
  value: string;
  tone: EvalTone;
};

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
  truthLabel: string; // publicLabel once
  evalAria: string;
  cells: EvalCell[]; // always 4, column-aligned
  extras: DecisionChip[]; // card-surface decisionFields, not extra columns
};

export type DiscoverInstrument = {
  search: {
    action: string;
    q: string;
    placeholder: string;
    aria: string;
    submit: string;
    tryLabel: string;
    suggestions: { label: string; href: string }[];
  };
  filters: {
    action: string;
    hiddenQ: string;
    regionTitle: string;
    categoryTitle: string;
    accessTitle: string;
    apply: string;
    regions: { value: string; checked: boolean }[];
    categories: { value: string; checked: boolean }[];
    access: { value: AccessModel; label: string; checked: boolean }[];
  };
};

export type DiscoverStage =
  | {
      kind: "shortlist";
      title: string;       // copy.shortlistTitle — this is the page title
      blurb: string;       // sectionBlurbSample | sectionBlurbMixed
      caveat: string;      // heroCaveatSample | heroCaveatVerified (one line, not a hero)
      countLabel: string;
      scope: string;
      capNote?: string;    // copy.resultsCap when total > 5
      trustNote: string;   // allSample | trustEvalShown
      columnHeaders: { id: EvalCell["id"]; label: string }[];
      rows: DiscoverRow[];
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

export type DiscoverPageModel = {
  locale: Locale;
  origin: {
    prefix: string; // catalogOrigin
    modeLabel: string; // database | sample-fallback
    note: string;
  };
  instrument: DiscoverInstrument;
  stage: DiscoverStage;
};

export function buildDiscoverPageModel(input: {
  locale: Locale;
  messages: Messages;
  query: DiscoverQuery;
  catalogOrigin: "database" | "sample-fallback";
  results: CatalogSourceView[];
  total: number;
  homeHref: string;
}): DiscoverPageModel;

export function readDiscoverQuery(
  searchParams: Record<string, string | string[] | undefined>,
): DiscoverQuery;
```

### Organizing structure

```
DiscoverPageModel
├── origin          → catalog chrome chip (not a pre-search paragraph)
├── instrument      → left rail / compact toolbar (search GET + filter GET)
└── stage           → hero
    ├── title/blurb/caveat/count  (existing keys, compact)
    ├── columnHeaders × 4
    └── rows[] | empty
```

There is no `sections: Array<Hero | Search | Filters>` plugin registry. A registry would invite a second composition path (`page.tsx` still rendering a hero). Two ways to do one task is a red flag.

### Data flow

1. URL → `readDiscoverQuery` (same `one` / `many` rules as today).
2. Catalog → `searchSources` (frozen).
3. Results + copy → `buildDiscoverPageModel` (owns origin/blurb/caveat/count/cells/deduped truth).
4. `DiscoverView` renders instrument + stage.
5. `DiscoverEvalRow` is a presentational map of `DiscoverRow`; it does not import ledger helpers.

Invariants encoded in types:

- Stage is a union (`shortlist` | `empty`); empty is not `rows.length === 0` guessed in JSX.
- Eval columns are a fixed 4-tuple (`app`, `required`, `format`, `checked`), so the grid cannot silently grow a fifth aligned column.
- Extra decision fields are `extras[]` under the identity cell, so scan alignment is preserved while the freeze (“card still shows those fields”) holds.
- `truthLabel` appears once on the model; the view has no second slot.

Validation stays where it is: catalog/zod and `isLocale`. The presentation builder does not re-validate sources.

What the public surface hides: copy branching (`hasCuratedVerified`, `allSample`, cap vs one/many), chip → tone mapping, duplicate-label policy, suggestion URLs.

What stays exposed: GET forms, checkbox names, row `href`s — because those *are* the product contract with the browser.

Interface depth: one function in, one model out, one view. No pass-through wrappers around `searchSources`.

### AppShell density

```ts
// additive prop; default preserves Detail
density?: "workspace" | "catalog";
```

`catalog`: horizontal identity bar (lime mark, name, origin chip in the bar, language). Children are full-bleed workbench. `workspace`: today’s sidebar + crumb + pill (Source Detail unchanged).

---

## Module map

### Change

| File | Role |
|------|------|
| `web/src/app/[locale]/page.tsx` | Fetch + `buildDiscoverPageModel` + `DiscoverView`. Delete inline hero/search/layout JSX. |
| `web/src/components/AppShell.tsx` | Add `density="catalog"` for Discover. Default remains workspace for Detail. |
| `web/src/components/discover/discover-page-model.ts` | Types + builder + `readDiscoverQuery`. |
| `web/src/components/discover/DiscoverView.tsx` | Instrument + stage markup. |
| `web/src/components/SourceCard.tsx` | Become `DiscoverEvalRow` (same file rename **or** replace in place). Ledger-row layout; drop duplicate `card-right` label. |
| `web/src/app/globals.css` | Workbench grid, ledger board, column rules, compact instrument, catalog chrome. Keep forest/lime/green tokens; evolve spacing/radius for rows vs stacked cards. |
| Discover page tests | First-viewport composition, GET freeze, empty, 5-cap, single truth label. |

### Freeze

| File | Why |
|------|-----|
| `web/src/lib/catalog.ts`, `catalog-service.ts`, `searchSources` | Semantics, 5-cap, origin, chips, `publicLabel`. |
| `web/src/lib/decision-profile.ts` | Card vs detail field sets. |
| `web/src/lib/types.ts` | Domain records. |
| `web/src/app/[locale]/sources/**` and API Starter | Must keep working; no Detail restyle in this candidate. |
| `web/src/i18n/catalogs/*` | Reuse keys. Touch only if a test proves a string cannot be relocated (not expected). |
| `prototype/index.html` | Reference stimulus; not the implementation surface. |
| Search suggestion list in `page.tsx` | May move into the builder as a constant; values stay the same four strings. |

---

## ASCII wireframes

### Desktop first viewport (1440 / 1024)

Search is a **rail**, not a hero. The ledger occupies the optical center.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ [K] KnowTheShape          Catalog: sample-fallback — fixtures   [lang ▾]    │
├─────────────────────────┬────────────────────────────────────────────────────┤
│ INSTRUMENT (sticky)     │ STAGE  Shortlist with Access Evaluation            │
│                         │        Compare params, success, format, evidence.  │
│  [  describe need   ]   │        Does not call live APIs.                    │
│  [ Search sources  ]    │                                                    │
│  Try  HK district  …    │  5 of 12 sources matching … · cap note             │
│                         │  All listings marked as sample                     │
│  Region                 │ ┌────────────────────────────────────────────────┐ │
│  [ ] SE Asia            │ │                 App success  Required  Format  │ │
│  [ ] East Asia          │ │                              /Overall          │ │
│                         │ │  HK Next Train   Partial     Key      JSON     │ │
│  Data category          │ │  Arrivals for…   warn        Open/Key  ok      │ │
│  [ ] Public data        │ │  how to start · access clarity · licence       │ │
│  [ ] Mobility           │ │  Sample                              Checked   │ │
│                         │ ├────────────────────────────────────────────────┤ │
│  Access model           │ │  DATA.GOV.HK     Unknown     Token    CSV      │ │
│  [ ] Open access        │ │  …                                             │ │
│  [ ] API key            │ └────────────────────────────────────────────────┘ │
│  [ ] Commercial         │                                                    │
│                         │  BYOK footer note (honesty, not live claims)       │
│  [ Apply filters ]      │                                                    │
└─────────────────────────┴────────────────────────────────────────────────────┘
```

No left dashboard. No eyebrow + 38px H1. Origin lives in the bar. Hero copy is the stage’s one-line caveat.

### Shortlist row (aligned eval spine)

```
┌── identity (flex) ──────────────┬── cells share one grid on the board ──────────┐
│ [ic] Name              Sample   │  App success │ Required │ Format │ Checked    │
│      one-line use               │  Partial     │ API key  │ JSON   │ 2026-11-12 │
│      HK · Mobility · Open       │  (tone)      │          │        │            │
│      how to start · clarity …   │              │          │        │            │
│      provider · id              │              │          │        │            │
└─────────────────────────────────┴──────────────────────────────────────────────┘
     whole row is one <a> to /[locale]/sources/[id]
     column headers painted once on the board, not per row
     truth label appears only in identity — never again on the right
```

Narrow (768): instrument collapses to a **toolbar** above the board (query + “Filters” disclosure). Still not a marketing hero.

320: identity stacks; four cells become a 2×2 using the same short labels (`App success`, `Required`, `Format`, `Checked`) — sentence case, not tracked-out caps. Empty state replaces the board, instrument remains.

---

## Color / type / layout / principles

Ground: this is an **evaluation log for builders**, closer to a ranger’s field sheet than a SaaS marketing page or an ops dashboard. Boldness lives in the **aligned eval columns**, not in a gradient hero.

### Color (evolve existing tokens, do not replace the brand)

| Token | Hex | Role |
|-------|-----|------|
| Forest bar | `#14251f` | Catalog identity bar only (not a 248px sidebar on Discover) |
| Lime mark | `#d9f36a` | Brand square + **1px left rule on the focused/hovered row** (the only lime on the stage) |
| Ink | `#17231f` | Names and eval values |
| Sage paper | `#eef3ee` | Page ground (slightly greener than today’s `#f4f6f3`, still not cream) |
| Board | `#f7faf6` | Single shortlist sheet |
| Rule | `#c5d4c8` | Vertical column guides on the board |
| Action green | `#176c55` | Search / apply only |
| Warn ochre | `#8a5a18` | Eval warn (existing meaning) |
| Ok moss | `#28684f` | Eval ok |

Rejected palettes: purple gradients, cream+terracotta, near-black + acid green, gold-pill spam. Phase pill **drops off Discover**; origin chip in the bar uses forest/sage, not a second amber badge competing with Sample.

### Type

Keep the existing UI sans (`--font-sans`, Segoe / PingFang HK / Yu Gothic / JhengHei). Do not add a display serif or a monospace for every data label.

| Role | Size / weight |
|------|----------------|
| Stage title (`shortlistTitle`) | 22–24px, weight 650, tracking −0.04em — page title, not a 38px campaign H1 |
| Row name | 15px, weight 650 |
| Eval values | 13px, weight 650, ink / ok / warn |
| Column headers | 12px, weight 550, muted — **sentence case**, no letter-spacing caps |
| Instrument / footer | 12–13px muted |

Line length on use/blurb stays under ~70 characters. No italicized single word in the title.

### Layout

**Workbench, left-aligned.** Two columns: instrument `minmax(220px, 16rem)`, stage `minmax(0, 1fr)`. The stage is one board (not five floating cards with identical 18px radius and the same soft shadow). Inner rows are separated by hairline rules; radius lives on the board (`~12px`), not on every cell. Max content width ~1280px so five rows and four columns remain comparable.

Alignment: identity column left; eval cells left-aligned under headers so a vertical scan of “Required” is possible. Do not center the shortlist.

Motion: none on load. Hover/focus: lime hairline on the row + slight board tint. Honor `prefers-reduced-motion`.

### Principles

1. **The shortlist is the page.** If search were removed, the first viewport would still explain the product.
2. **Align to compare.** Shared column headers beat per-card label stacks.
3. **One truth mark.** Sample/Verified/suspended appears once per row.
4. **Quiet instrument.** Search looks like a tool (border, 40px control), not a featured card with a drop shadow.
5. **Forest ledger, not dashboard.** Chrome is an identity bar; MVP pedagogy stays in copy (`shortlistTitle`, blurb), not a second nav.

Self-critique vs AI defaults: this is not a search-hero, not a broadsheet (no hairline-everything + serif display), not a SaaS card kit (one board, not five equal cards), not ALL-CAPS eyebrows. Lime is a row cursor, not a neon theme.

---

## Synthesis decision

Left for arena synthesis. This runner is Candidate B only; it must not absorb Candidate A’s search-primary first viewport.

---

## Tradeoffs accepted

- We accept **losing the large marketing H1** in exchange for eval visible without scrolling on 1024+. `heroTitle` is unused on Discover in this candidate (key remains for i18n stability; do not delete catalogs).
- We accept an **AppShell density flag** in exchange for one chrome owner. Discover does not grow a second shell component.
- We accept **non-sortable columns** in exchange for not implying table semantics we do not have. Markup may be `role="table"` for scan/AT, but headers are not sort controls.
- We accept **decision extras wrapping under the name** in exchange for a stable 4-column scan. Coverage/licence/clarity remain visible; they do not become a sixth aligned column.
- We accept **two GET forms** (search vs filters) as today, rather than a client store, in exchange for freeze compliance.
- We accept **Detail still looking like a workspace** in exchange for not expanding this upgrade into Source Detail.

---

## Alternatives considered

1. **Search-primary landing** (need field as optical hero, shortlist below). Hides the evaluation job behind a marketing block — the current debt, and Candidate A’s axis. Rejected here. Callers would still compose “campaign then results,” a shallow page with a large surface and little policy.

2. **Keep stacked `SourceCard`s, move the eval strip above the title.** Interface stays a list of self-labelled mini-dashboards. Scan across sources still requires reading four keys five times. Rejected: same information leakage of labels, weaker job clarity.

3. **Interactive data-grid (sort, resize, virtualize).** Exposes grid machinery the product does not own (sort order ≠ `searchSources` rank). Callers would learn a table API instead of GET search. Rejected as interface bloat.

4. **Kanban by access model (Open / Key / Commercial).** Splits the 5-cap shortlist into lanes so comparison of format/checked is worse. Rejected: fights Access-first *evaluation*, which is field-wise, not lane-wise.

5. **Discover-only `DiscoverChrome` beside unchanged `AppShell`.** Two ways to wrap a locale page. An agent will copy whichever file it opens. Rejected per split ownership / two ways.

6. **Section registry `model.blocks[]` rendered by a switch.** Looks flexible; actually invites a hero block sneaking back. Rejected: shallow plugin surface, hidden policy still in the builder plus the switch.

---

## Open questions and risks

- Should unused `discover.heroTitle` / `discover.eyebrow` stay in catalogs for locale tests that assert they differ, even if Discover does not render them?
- Are card-surface extras (`howToStart`, clarity, licence, coverage) enough as a wrap line, or does the freeze require them to stay as labelled `eval-line`s?
- Does `role="table"` plus a single row `Link` create AT issues (interactive content inside a table row), and should the row be a `div` grid with an inner link on the name instead?
- Catalog `density` on Discover removes the Phase pill — is origin-in-bar enough honesty, or must `common.phasePill` remain visible?

---

## Next implementation step

Write a failing Discover composition test that expects an Access Evaluation board with shared column headers, a single truth label per row, GET `q`/`region`/`category`/`access`, and no workspace “MVP focus” nav — then implement `buildDiscoverPageModel` + `density="catalog"` until it passes.

---

## Non-goals

- Changing `searchSources` ranking, filters, or the 5-cap.
- Inventing live/verified/available claims or probing publishers.
- Accounts, MCP runtime, payments, proxy, credential custody, deploy.
- Restyling Source Detail, API Starter, or `prototype/index.html`.
- Client search stores, new CSS frameworks, data-grid libraries.
- A search-hero / campaign first viewport (that is the other candidate’s job).
- Deleting i18n keys in this pass.
- Sidebar “workspace” IA as the Discover frame.

---

## Red-flag screen (this candidate)

| Flag | How this sketch avoids it |
|------|---------------------------|
| Shallow module | `buildDiscoverPageModel` hides copy/chip/dedupe policy behind one function. |
| Information leakage | View does not call ledger helpers; catalog remains the owner. |
| Temporal decomposition | No load/validate/transform pipeline modules for presentation. |
| Pass-through | No wrapper around `searchSources`. |
| Split ownership | One AppShell; one builder; one truth label field. |
| Two ways | No parallel hero JSX in `page.tsx`; no second chrome component. |
| Importable internals | Chip mapping lives next to the builder, not re-exported as public catalog API. |
| Hand-synced list | Column header labels derived from the same `EvalCell["id"]` union as cells. |
