# Candidate A — Search-primary Discover

Presentation composition for Discover (`/[locale]`). The plain-language need and the search field own the first viewport. The shortlist follows as an Access Evaluation ledger. Dashboard chrome stays off this page.

This package is a sketch. It does not change application code. `searchSources`, the URL contract, the 5-cap, truth labels, and the source detail page stay as they are.

The page builds one `DiscoverPageModel` and renders it through one component, `DiscoverPage`, in an order the type fixes: search stage, then shortlist. Source detail keeps today’s `AppShell` workspace chrome by default.

## Usage

A reader of the locale page should see three steps: read the query, run the frozen search, render the model. The page does not choose caveats, count copy, empty versus rows, or chip order.

```tsx
import { DiscoverPage } from "@/components/discover/DiscoverPage";
import {
  SHORTLIST_CAP,
  buildDiscoverPageModel,
  readDiscoverQuery,
} from "@/components/discover/model";
import { searchSources } from "@/lib/catalog";
import { listCatalogSources } from "@/lib/catalog-service";

// app/[locale]/page.tsx — after the locale guard and getMessages()
const query = readDiscoverQuery(sp);
const { sources, source: catalogOrigin } = await listCatalogSources();
const found = searchSources(sources, {
  q: query.q,
  regions: query.regions,
  categories: query.categories,
  access: query.access,
  limit: SHORTLIST_CAP,
});

const model = buildDiscoverPageModel({
  locale,
  messages,
  homeHref: home,
  query,
  catalogOrigin,
  found,
});

return <DiscoverPage model={model} />;
```

`DiscoverPage` is the only composition call site. Its stages are file-private, so another file cannot render the shortlist above the field.

```tsx
// components/discover/DiscoverPage.tsx
export function DiscoverPage({ model }: { model: DiscoverPageModel }) {
  return (
    <AppShell chrome="search" mast={model.frame}>
      <SearchStage search={model.search} />
      <ShortlistStage shortlist={model.shortlist} />
    </AppShell>
  );
}
```

The row is the third call site. It receives a finished row. It does not call `publicLabel`, the ledger chip helpers, or `decisionFields`.

```tsx
// private function in DiscoverPage.tsx — not exported
function ShortlistRow({ row }: { row: DiscoverRowModel }) {
  return (
    <Link className="ledger-row" href={row.href}>
      <RowIdentity row={row} />
      {row.ledger.map((chip) => (
        <span className="ledger-cell" key={chip.id}>
          <span className="eval-k">{chip.label}</span>
          <b className={toneClass(chip.tone)}>{chip.value}</b>
        </span>
      ))}
      <RowExtras extras={row.extras} />
    </Link>
  );
}
```

A unit test is the other consumer of the builder. It asserts capped versus open counts, the empty union, the sample versus verified caveat, four ledger cells, and one truth label. It does not render the page.

## Shape

Organizing structure. The page always has both stages. Branches live inside the stage, not as optional sections the caller can reorder.

```
DiscoverPageModel
├── frame        DiscoverFrameModel       masthead copy + language switcher inputs
├── search       DiscoverSearchModel      rendered first, always
└── shortlist    DiscoverShortlistModel   rendered second, always
    ├── count    DiscoverCount             open | capped
    ├── filters  DiscoverFilterModel       exactly three groups, fixed order
    └── results  DiscoverResults           empty | rows of length 1..5
```

```ts
/** GET names. Page parser and both forms import this. One list. */
export const DISCOVER_FIELDS = {
  q: "q",
  region: "region",
  category: "category",
  access: "access",
} as const;

/**
 * Shortlist length and searchSources limit.
 * The i18n string `resultsCapped` also says "5". A test locks this constant at 5
 * so the two cannot drift inside this approval.
 */
export const SHORTLIST_CAP = 5;

export type DiscoverQuery = {
  q: string;
  regions: readonly string[];
  categories: readonly string[];
  access: readonly AccessModel[];
};

export type DiscoverPageInput = {
  locale: Locale;
  messages: Messages;
  homeHref: string;
  query: DiscoverQuery;
  catalogOrigin: "database" | "sample-fallback";
  found: {
    results: readonly CatalogSourceView[];
    total: number;
  };
};

export type DiscoverPageModel = {
  frame: DiscoverFrameModel;
  search: DiscoverSearchModel;
  shortlist: DiscoverShortlistModel;
};

/** Strings the masthead may show, besides the constant wordmark "KnowTheShape". */
export type DiscoverMastCopy = {
  brandSub: string;
  phaseLabel: string;
};

export type DiscoverFrameModel = {
  homeHref: string;
  copy: DiscoverMastCopy;
  locale: Locale;
  /** Passed only into the existing LanguageSwitcher. The mast reads `copy`. */
  messages: Messages;
};

export type DiscoverSuggestion = {
  label: string;
  href: string;
};

export type DiscoverOriginLine = {
  lead: string;
  value: string;
  note: string;
  kind: "database" | "sample-fallback";
};

export type DiscoverSearchModel = {
  action: string;
  queryName: typeof DISCOVER_FIELDS.q;
  query: string;
  title: string;
  support: string;
  caveat: string;
  placeholder: string;
  searchAria: string;
  submitLabel: string;
  tryLabel: string;
  suggestions: readonly DiscoverSuggestion[];
  origin: DiscoverOriginLine;
};

export type DiscoverEvalChip = {
  id: string;
  label: string;
  value: string;
  tone: "ok" | "warn" | "neutral";
};

export type DiscoverLedger = readonly [
  DiscoverEvalChip,
  DiscoverEvalChip,
  DiscoverEvalChip,
  DiscoverEvalChip,
];

export type DiscoverRowModel = {
  id: string;
  href: string;
  name: string;
  useLine: string;
  icon: string;
  /** publicLabel, rendered once, beside the name. */
  label: string;
  country: string;
  category: string;
  access: { label: string; tone: "open" | "key" | "commercial" };
  evalAria: string;
  /**
   * Slot 0 is per row: evalOverall for curated, evalAppSuccess for sample.
   * Slots 1–3 are Required, Format, Checked. Always present, always this order.
   */
  ledger: DiscoverLedger;
  /** decisionFields(source, "card"), hrefs already stripped by that helper. */
  extras: readonly DiscoverEvalChip[];
  provider: string;
  sourceId: string;
};

export type DiscoverCount =
  | { kind: "open"; countLabel: string; scope: string }
  | { kind: "capped"; countLabel: string; scope: string; capNote: string };

export type DiscoverFilterOption = {
  value: string;
  label: string;
  checked: boolean;
};

export type DiscoverFilterGroup = {
  name: "region" | "category" | "access";
  title: string;
  options: readonly DiscoverFilterOption[];
};

export type DiscoverFilterModel = {
  action: string;
  hiddenQueryName: typeof DISCOVER_FIELDS.q;
  hiddenQuery: string;
  groups: readonly [
    DiscoverFilterGroup,
    DiscoverFilterGroup,
    DiscoverFilterGroup,
  ];
  applyLabel: string;
};

export type DiscoverResults =
  | { kind: "empty"; title: string; body: string }
  | {
      kind: "rows";
      items: readonly [
        DiscoverRowModel,
        ...DiscoverRowModel[],
      ] & { length: 1 | 2 | 3 | 4 | 5 };
    };

export type DiscoverShortlistModel = {
  title: string;
  blurb: string;
  trustNote: string;
  count: DiscoverCount;
  filters: DiscoverFilterModel;
  results: DiscoverResults;
  footerNote: string;
};
```

Signatures. Bodies stay unimplemented until a later phase. Comments are the policy the body has to keep.

```ts
export function readDiscoverQuery(
  raw: Record<string, string | string[] | undefined>,
): DiscoverQuery {
  // Parse with DISCOVER_FIELDS only.
  // Repeat keys become a list. Missing keys become "".
  // access values that are not Open | Key | Commercial are dropped here.
  // Region and category values stay raw strings; searchSources already matches them.
  throw new Error("not implemented");
}

export function buildDiscoverPageModel(
  input: DiscoverPageInput,
): DiscoverPageModel {
  // Does not search, fetch, or read searchParams.
  // Trusts CatalogSourceView. Slices found.results to SHORTLIST_CAP.
  // Cap kind is "capped" only when found.total > SHORTLIST_CAP.
  // results.kind is "empty" only when the sliced list is empty.
  // Caveat, blurb, and trustNote are chosen from messages.discover
  // using the same hasCuratedVerified / allSample tests the page uses today.
  // Do not call shortlistResultsCopy: that helper is English-only.
  // Each row: publicLabel once, four ledger chips, decisionFields(..., "card").
  // Ledger slot 0 tone uses today's Fail|Partial|Unknown|No ledger|NOT_TESTED rule.
  // Checked stays tone "neutral". Decision-field tones pass through.
  // Suggestion hrefs are `${homeHref}?q=`. Filter checks mirror query.
  throw new Error("not implemented");
}

export function DiscoverPage({
  model,
}: {
  model: DiscoverPageModel;
}): JSX.Element {
  throw new Error("not implemented");
}
```

AppShell’s public props become a union. The workspace arm is the current signature, so the detail page keeps compiling without a new prop.

```ts
type WorkspaceShellProps = {
  chrome?: "workspace";
  children: ReactNode;
  crumb: string;
  locale: Locale;
  messages: Messages;
};

type SearchShellProps = {
  chrome: "search";
  children: ReactNode;
  mast: DiscoverFrameModel;
};

export function AppShell(props: WorkspaceShellProps | SearchShellProps): JSX.Element {
  // chrome "search" renders the masthead and <main class="discover">.
  // It does not render the sidebar, crumb, workspace label, or MVP focus.
  // Any other call renders today's workspace shell, unchanged.
  throw new Error("not implemented");
}
```

Data flow. `readDiscoverQuery` is the wire boundary. `searchSources` stays the catalog boundary and stays in the page. `buildDiscoverPageModel` is the presentation boundary: catalog views and message catalogs go in, a view model comes out. `DiscoverPage` and `ShortlistRow` trust that model. They do not import `@/lib/catalog` or `@/lib/decision-profile`.

Invariants encoded in the types:

- Search is a required field on the model, not a section the caller may omit.
- The shortlist is the other required field. Order is the order of the two JSX lines inside `DiscoverPage`.
- A row list cannot be empty and cannot be longer than five. Empty is a different union arm, so the empty copy and the row loop are not both available.
- The cap note exists only on the capped arm, next to the capped count string.
- The eval scan is a 4-tuple. Extra decision fields cannot become a fifth column.
- Filter groups are a 3-tuple: region, category, access. Field names are the `DISCOVER_FIELDS` constants.
- Query parsing drops unknown `access` values before they reach `searchSources`.

What the public surface hides: caveat selection, origin sentence, count and cap copy, empty versus rows, chip order and tone, the single truth label, suggestion URLs, which filter boxes are checked, and which shell chrome Discover uses.

What stays exposed: the model fields the view prints, the GET field names (they are the URL contract), and `SHORTLIST_CAP` (the page must pass it into `searchSources`). The view still emits real `<form method="get">` markup. That is the frozen behavior, not a second search API.

Interface depth. Callers complete Discover by calling `readDiscoverQuery`, `searchSources`, `buildDiscoverPageModel`, and `DiscoverPage`. They do not assemble chips, labels, or sections. `SearchStage`, `ShortlistStage`, and `ShortlistRow` are not exported. There is no `layout` prop and no section list.

Shared state. The page is a server render of the URL. Two requests do not write a shared store. Submitting a form twice navigates to the same GET URL.

Validation. `readDiscoverQuery` validates the wire shape. The locale guard in the page stays where it is (`notFound` before the model). Inside the model, values are already domain types. The builder’s only defensive step is slicing a too-long `found.results` to five, so a mistaken caller cannot paint a sixth row.

## Module map

Change:

| File | Change |
| --- | --- |
| `web/src/app/[locale]/page.tsx` | Replace inline sections with the usage sketch. Delete the local suggestion, region, and category arrays. |
| `web/src/components/discover/model.ts` | New. Types, `DISCOVER_FIELDS`, `SHORTLIST_CAP`, the option lists, `readDiscoverQuery`, `buildDiscoverPageModel`. |
| `web/src/components/discover/model.test.ts` | New. Builder invariants only. |
| `web/src/components/discover/DiscoverPage.tsx` | New. `DiscoverPage` plus private `SearchStage`, `ShortlistStage`, `ShortlistRow`. |
| `web/src/components/AppShell.tsx` | Add the `chrome` union. Default remains the workspace shell. |
| `web/src/components/SourceCard.tsx` | Delete after the row moves into `DiscoverPage.tsx`. One caller today. |
| `web/src/app/globals.css` | Add `.shell-search` and `.discover` rules. Guard the existing `@media (max-width: 1000px) .shell` rule with `.shell:not(.shell-search)` so the icon rail cannot clip this page. Retire `.api-card` hover-lift rules when the row no longer uses them. |

Freeze:

- `web/src/lib/catalog.ts` — `searchSources`, `publicLabel`, ledger chip helpers. Called, not edited. Do not route copy through `shortlistResultsCopy`.
- `web/src/lib/catalog-service.ts`, `web/src/lib/types.ts`, `web/src/lib/decision-profile.ts`.
- `web/src/app/[locale]/sources/[id]/page.tsx` and API Starter components. They keep `<AppShell crumb=…>` with no `chrome` prop.
- `web/src/components/LanguageSwitcher.tsx`.
- `web/src/i18n/**` — no new keys, no rewritten strings. `discover.eyebrow` becomes unused on the page and stays in the catalogs.
- `prototype/index.html`.
- URL values for region, category, and access. Suggestion phrases stay the current English list, stored once in `model.ts`.

CSS ownership. Detail rules (`.detail`, `.api-starter`, `.notice`, `.connect-strip`) are not restyled. Discover rules hang off `.discover` and `.shell-search`. The one shared edit is the sidebar breakpoint exclusion above.

## Wireframes

Desktop first viewport. Content column 1120px, left aligned, on a window about 1440×900. The search stage fits above the fold. The shortlist title and the first row may peek. They do not sit above the field.

```
┌────────────────────────────────────────────────────────────────────────┐
│ [K] KnowTheShape                               Phase 1 · sample catalog│
│     Access evaluation                                      Language ▾ │
│                                                                        │
│  Evaluate a source before you connect.                                 │
│  Describe the data you need. This Phase 1 catalog shows up to five     │
│  matches with Access Evaluation fields and thin connection steps.      │
│                                                                        │
│  Describe the data you need… e.g. Hong Kong open data for a district…  │
│  ──────────────────────────────────────────────────────────  ┌────────┐│
│                                                               │ Search ││
│                                                               │ sources││
│                                                               └────────┘│
│  Try   Hong Kong open district data   Hong Kong transport arrivals     │
│        Population data for Japan   Singapore                            │
│                                                                        │
│  It does not call live APIs or verify publishers.                      │
│  Catalog origin: sample-fallback — run npm run db:setup for DB-backed  │
│  mode.                                                                  │
│                                                                        │
│  Shortlist with Access Evaluation                                       │
└────────────────────────────────────────────────────────────────────────┘
```

The submit control is lime with forest ink, the same pairing as the K tile. The field is an underline, not a card. The phase line is text in the existing truth amber, not a pill. The caveat and the catalog origin sit under the suggestions, in that order, so both stay visible without pushing the field down.

Shortlist row, desktop. Filters belong to the shortlist band. The four ledger values share one horizontal band on every row. The first cell’s label is per row (`App success` or `Eval overall`), so there is no shared header that would lie on a mixed list. Required, Format, and Checked still line up because every row has those three slots.

```
┌─ Region ─────────┬──────────────────────────────────────────────────────┐
│ ☐ Southeast Asia │ Name of source                         Sample listing│
│ ☐ East Asia      │ One-line use for this source.                        │
│ ☐ South Asia     │ Hong Kong    Public data    Open access              │
│ Data category    │                                                      │
│ ☐ Public data    │ App success   Required      Format        Checked    │
│ ☐ Mobility       │ Partial       station id    JSON          2026-03-01 │
│ ☐ Commerce       │                                                      │
│ ☐ Climate        │ How to start  Register for a key                     │
│ ☐ Business       │ Access clarity  Documented                           │
│ Access model     │ Docs clarity  Partial                                │
│ ☐ Open access    │ Licence  CC-BY-4.0                                   │
│ ☐ API key        │ Coverage  Hong Kong                                  │
│ ☐ Commercial     │                                                      │
│ [Apply filters]  │ Transport Department                    hk-td-eta    │
├──────────────────┼──────────────────────────────────────────────────────┤
│                  │ next row, same four columns                          │
├──────────────────┴──────────────────────────────────────────────────────┤
│ Sample fixtures remain illustrative. … BYOK — connect with your own    │
│ credentials.                                                            │
└─────────────────────────────────────────────────────────────────────────┘
```

Empty results keep the filter form and replace the rows with `emptyTitle` / `emptyBody`. The search stage above does not change.

Responsive path. The search stage stays the first block at every width. Filters never move above it.

| Width | Search | Filters | Ledger |
| --- | --- | --- | --- |
| 1440 and 1024 | Field and lime button on one row. Content max 1120. | 200px rail inside the shortlist. | Four columns beside the identity. Extras wrap under that band. |
| 768 | Same row if it fits; button wraps under the field when the row would overflow. | Three fieldsets in a row under the shortlist title, still below the search stage. | Four columns while the sum of the tracks fits; otherwise the four cells stack under the identity and each `.eval-k` stays visible. |
| 320 | Field full width, button full width under it, min height 44px. Suggestions wrap. Masthead stacks the language control under the wordmark. | Fieldsets stack under the shortlist title. They stay open. | Stacked cells, label then value. One truth label. |

Focus uses the existing 2px green outline. The row is one link. Filter controls stay native checkboxes and a submit button. There is no loading skeleton: the page is still a server render.

## Visual direction

The subject is a builder checking whether an Asian data source is worth a BYOK call. The page should feel like a field ledger that starts with a question, not like a product dashboard and not like a search-engine homepage.

Revision against the generic version of this brief. A centered card with a soft shadow was the first layout, and it is the default “search hero.” The field is left aligned with the ledger instead, and it has no card. A lime wash behind the hero was the second temptation, and it slides toward acid-green on a dark band. Lime stays on two objects: the existing K tile and the submit button. A shared ALL-CAPS column header was the third, and it cannot name slot 0 honestly when one row says App success and the next says Eval overall. Slot labels stay inside the cells.

### Color

Six roles, evolved from the current tokens. No new hue.

| Role | Hex | Where |
| --- | --- | --- |
| Ground | `#f4f6f3` | Page background (`--bg`). |
| Ink | `#17231f` | Titles, row names, ledger values (`--ink`). |
| Forest | `#14251f` | Field underline, wordmark, button text (`--nav`). |
| Action | `#176c55` | Text links, focus ring, “open access” tag (`--green`). |
| Mark | `#d9f36a` | K tile and the search submit button (`--lime`). |
| Truth | `#86621c` on `#fff6e4` | The one truth label, and the phase line. Existing sample amber. |

Row rules use the current line `#e3e9e4`. Support text uses the current muted `#718078`, a tint of the ink, not a separate brand color. Warn values keep `eval-warn`. Ok values keep `eval-ok`.

### Type

Keep the current system stack, including the CJK fallbacks already on `body` (`PingFang HK`, `Microsoft JhengHei`, and the rest). Do not add a webfont. Personality is scale and weight.

| Use | Size | Weight | Notes |
| --- | --- | --- | --- |
| Search title | 28px / 1.2 | 650 | Left aligned. Tracking about -0.4px. One or two lines. |
| Support | 15px / 1.45 | 400 | Muted. Max 66ch. |
| Field | 18px / 1.3 | 450 | Placeholder in muted. |
| Submit | 15px | 650 | Existing `searchButton` string, forest on lime. |
| Suggestions | 14px | 450 | Action green, underline on hover. |
| Status | 13px / 1.4 | 400 | Caveat, then origin. |
| Shortlist title | 18px | 650 | Smaller than the search title. |
| Row name | 16px | 650 | |
| Ledger key | 12px | 600 | Sentence case. The current uppercase filter titles do not apply inside `.discover`. |
| Ledger value | 14px | 650 | |
| Truth label | 12px | 650 | Sentence case. Do not uppercase `publicLabel`. |

### Layout

Left aligned. The content column is `max-width: 1120px`, centered with `margin-inline: auto`, padding `32px 40px 64px` from 1024 up and `20px 16px 48px` at 320. The support sentence is the only measure cap (66ch). The field, the ledger, and the footer share the column’s left edge.

The search field is a 2px forest underline, height 52px, on the ground color. The submit button sits at the end of that row, min-height 48px, padding `0 18px`, radius 8px. The K tile keeps its current size and radius.

A shortlist row has no radius, no shadow, and no hover lift. Rows are separated by a 1px line. Hover changes that line to action green. The identity block is about 1.4fr and each ledger slot is about 0.7fr, with a 16px column gap. Extras are a wrapping list under the band: key in muted, value in ink, 12px, gap 16px.

The truth label sits on the name line, once. Provider and source id sit on the last line of the identity, muted, with a gap between them.

### Principles

1. The search field is the hero. The title and the support sentence exist to make the field understandable. Lime marks the two starts: the wordmark and the submit button.
2. The shortlist is a ledger under the same left edge. Access Evaluation is four aligned values, then the extra decision fields on a quieter line.
3. Honesty stays on the page in the product’s own words: phase line in the masthead, caveat and catalog origin under the field, one truth label on the row, BYOK note at the foot.
4. Chrome that is not this job is absent here: sidebar, crumb, workspace label, MVP focus, eyebrow. Source detail still has the workspace shell.

Motion. No entrance animation. The only hover is the row rule changing color. `prefers-reduced-motion` has no animation to disable. Keyboard focus stays visible.

## Rationale

### Problem

Discover’s job is a plain-language need, then a five-row Access Evaluation shortlist. The current page is a dashboard: a forest sidebar, a crumb, an MVP-focus block, an eyebrow, a hero, and a catalog-origin paragraph all come before the field. On a short window the field is below the fold. Cards then repeat the truth label and stack the eval lines, so the four facts a builder compares are hard to scan down the list.

The shape has to stay inside the freeze. GET params `q`, `region`, `category`, and `access`. Cap of 5. The same eval fields and `publicLabel` strings. Catalog origin still says database or sample-fallback. Empty state, detail links, language switcher, and the BYOK footer stay. `AppShell` is also the detail page’s frame, and API Starter work on that page must keep rendering. Copy comes from `messages.discover`. A new key is not required. `shortlistResultsCopy` in `catalog.ts` looks reusable and is the wrong source: it returns English only.

### Usage (caller's view)

The spec is the usage sketch at the top of this file. Three call sites:

1. `page.tsx` reads the query, calls `searchSources` with `SHORTLIST_CAP`, builds the model, returns `<DiscoverPage model={model} />`.
2. `DiscoverPage` places `model.search` above `model.shortlist` inside `<AppShell chrome="search" mast={model.frame} />`.
3. Private `ShortlistRow` prints `row.label` once and maps `row.ledger`, a 4-tuple.

The type sketch matches those calls. `DiscoverPage` takes the whole model. The row takes `DiscoverRowModel`. Neither takes `CatalogSourceView` or `Messages`.

### Shape

`buildDiscoverPageModel` is the deep module. It hides every presentation branch the current page inlines: which caveat, which blurb, which count string, whether the cap note exists, empty versus rows, chip tone, and the single truth label. The view is a thin reading of that model, plus two GET forms whose field names come from `DISCOVER_FIELDS`.

Load-bearing decisions:

- Fixed two-stage model, per encode-lessons-in-structure. A section registry would let the next edit put the hero back above the field.
- Query strings are parsed in `readDiscoverQuery` and do not appear on the view model, per boundary-discipline.
- Chip text is produced once, in the builder, by the existing ledger helpers and `decisionFields(source, "card")`. The row cannot invent a second label.
- `AppShell` grows a `chrome` union and defaults to `workspace`. Detail stays a one-line caller. The brand mark has one owner.
- The 5-cap has one constant, `SHORTLIST_CAP`, used as the `searchSources` limit and as the slice. The translated “5” stays in `resultsCapped` and is locked by a test.
- Filter options and suggestions move to `model.ts` with the builder. The page stops keeping a second copy.

The public surface is those two functions, the cap constant, the field-name constant, `DiscoverPage`, and the `chrome` union. That is smaller than today’s page, which is the composition, the copy branches, and the catalog policy in one file.

### Synthesis decision

This file is Candidate A only. Arena synthesis records which candidate became the base. Nothing in this section is that decision.

### Tradeoffs accepted

- We accept a `chrome` union on the shared shell in exchange for one brand mark and a detail page that does not change its call.
- We accept the support sentence (today’s `heroBody`, about two lines) above the field in exchange for keeping the five-match promise visible.
- We accept the caveat and the catalog origin under the suggestions in exchange for a field that fits a short window. Both sentences stay on the page.
- We accept repeated ledger keys inside each row in exchange for an honest slot-0 label (`App success` versus `Eval overall`) and columns that still align.
- We accept up to five extra decision fields on a second line in exchange for not dropping `decisionFields(..., "card")` and not adding a fifth column.
- We accept the existing submit string, including its arrow character, in exchange for adding no i18n keys.
- We accept an unused `discover.eyebrow` key in the four catalogs in exchange for not churning translations.
- We accept a full GET navigation on each search or filter apply in exchange for leaving the no-client-store contract alone.
- We accept private stage functions in one file in exchange for a caller that cannot reorder the page.
- We accept one edit to the existing 1000px `.shell` media query in exchange for the search chrome not inheriting the icon rail.

### Alternatives considered

Rejected: an ordered section registry (`sections: DiscoverSection[]` rendered by a switch). The caller can sort, filter, or insert a hero section. The search-first rule becomes a comment. The registry hides less than it exposes: every new section is a new public variant the page has to understand. The two-field model hides the order inside `DiscoverPage`.

Rejected: keep the workspace shell and only shorten the hero. The sidebar, crumb, and MVP-focus block still compete with the field. The public composition is unchanged, so the next edit can grow the hero again. Interface depth is flat: the page still owns every branch.

Rejected: a separate `DiscoverFrame` that copies the K tile, the wordmark, and the language control. Detail would be untouched, which is attractive, and the mark would have two owners. A masthead tweak would need both files. The `chrome` union hides the search mast behind the shell the app already uses, and the default arm keeps detail stable.

Rejected: a row of filter pills between the title and the field, or between the field and the rows. Region, category, and access are eleven checkboxes. Placed above the ledger they push the first row down; placed above the field they push the field down. Filters are shortlist state. The model hangs them on `shortlist.filters`, and the layout keeps that band under the search stage.

Rejected: a shared four-column header and no per-cell keys. Slot 0’s label is not stable across a mixed sample and curated list. A header would hide that. Per-cell keys keep the scan aligned and name the right fact.

Rejected: leave `SourceCard` exported and add `layout="ledger"`. Two row layouts, and the old props (`source`, `locale`, `messages`) remain the easy import. Folding the row into private `ShortlistRow` and deleting `SourceCard.tsx` leaves one way to paint a result.

Rejected: pass `CatalogSourceView` into the row and let the row call `publicLabel` and the ledger helpers. The page would still branch on the caveat, and the row would branch on the chips. Two modules would own truth copy. The builder owns it once.

### Open questions and risks

- Should source detail drop the workspace sidebar in a later pass? This candidate leaves that chrome in place so API Starter layout stays put.
- Is 1120px too narrow once extras run long on a 1440 screen? The sketch wraps extras rather than widening the column. Worth a look at a real curated row during implementation.
- The translated cap string hardcodes “5” in four locales. The test locks the constant, not the translations. Is a constant-only lock enough while the cap stays frozen?
- `readDiscoverQuery` drops unknown `access` values. Today the page casts them and `searchSources` ignores mismatches. Is dropping them at the parser the behavior we want to lock, or should unknown values still round-trip in the hidden form field?

### Next implementation step

Write a failing `model.test.ts` that locks `SHORTLIST_CAP`, the capped versus open count arms, the empty arm, the sample versus verified caveat, a four-cell ledger, and a single `label`, then implement `buildDiscoverPageModel` against that test.

## Non-goals

- No change to `searchSources` matching, ranking, or the public catalog filter.
- No client search store, no new state library, no spinner.
- No new i18n keys and no rewritten catalog strings.
- No second truth label, and no invented live or verified claim. `publicLabel` remains the only label source.
- No nested publisher links inside the row. The row is one link to `/[locale]/sources/[id]`. Decision-field hrefs stay on the detail page, where `decisionFields` already keeps them.
- No redesign of source detail, API Starter, or the workspace sidebar those pages use.
- No accounts, MCP runtime, payments, proxy, deploy, or source probes.
- No webfont, no purple gradient, no cream-and-terracotta palette, no broadsheet rules, no card-kit shadow on the rows.
- No section registry and no second card component.
- This candidate does not try the access-eval-as-hero composition. That is a different structure.
