# Candidate D — Stage-first stack

Arena 2 design only. No application code in this document.

**Axis.** On ≤800px the visual and tab order is **search toolbar → Access Evaluation stage/board → filters**. Desktop may keep a compact filter rail, but the rail must not bury the board. This is a **reorder + compact-rail** design, not a filters-as-disclosure design.

**Screen job.** An Asia-data builder types a need, sees up to five Access Evaluation candidates, then optionally refines. Filters are a secondary instrument, not the first-viewport hero.

---

## 1. Usage sketch

1. Catalog bar stays as today (density freeze).
2. Person meets a **search toolbar**: need line, GET `q` field, submit, suggestion links.
3. Person meets the **stage**: title, count/cap, Access Evaluation board (or empty).
4. Person **optionally** scrolls to **filters** (or uses them in the desktop rail) and submits the existing GET `region` / `category` / `access` form. Hidden `q` is unchanged.
5. On a phone, each shortlist row is a **stacked eval card**: identity, then eval spine with **label above value**, then extras. No sideways scroll.

Filters stay fully visible. They are never inside `<details>`, a “Filters” disclosure, a drawer, or a modal. Candidate C owns that axis. Candidate D owns **source order and grid areas**.

---

## 2. Forced composition (the structural difference)

Today `.instrument` is one sticky column that contains need + search + **every filter checkbox**, then `.stage`. Measured result: board top ≈ 1051–1329px at 768/390; sticky instrument ≈ 971px at 1440×900.

Candidate D **breaks the instrument into two grid items** so CSS can place the stage between them.

```
.workbench children (thin markup):
  [search toolbar]     grid-area: search
  [GET filter form]    grid-area: filters   id="discover-filters"
  [stage + board]      grid-area: stage     id="shortlist" (already)
```

**Wide (>800px)**

```
grid-template-areas:
  "search  search"
  "filters stage";
grid-template-columns: minmax(13rem, 14.5rem) minmax(0, 1fr);
```

Search is a **full-width toolbar**. Filters occupy a **short rail** beside the board, not a 971px sticky stack that includes search.

**Narrow (≤800px)**

```
grid-template-areas:
  "search"
  "stage"
  "filters";
grid-template-columns: minmax(0, 1fr);
```

Same DOM. No JS. No disclosure. First viewport is search + stage. Filters sit **below** the five-cap board.

`display: contents` on a leftover `.instrument` wrapper is allowed if it is cheaper than deleting the wrapper, but the **three named areas** are mandatory. Do not keep search and filters as an atomic block that always precedes `.stage`.

---

## 3. Wireframes

Left-aligned catalog, forest/lime tokens unchanged. ASCII is viewport chrome, not a new brand.

### 3.1 Desktop 1440×900

```
| KnowTheShape          catalog origin …        [lang]          |  catalog-bar
+----------------------------------------------------------------+
| Need: describe a source in plain language                      |
| [ q .............................................. ] [Search]  |  SEARCH (span 2)
| Try  Hong Kong transport arrivals  Open weather …              |
+------------------+---------------------------------------------+
| Access           | Shortlist with Access Evaluation            |
| □ Open  □ Key    | 5 of 9 in this sample · at most 5           |
| Region           | +-----------------------------------------+ |
| □ Hong Kong …    | | name     | how     | params | fmt | … | | |
| Category         | |----------|---------|--------|-----|---| | |
| □ Transport …    | | Arrival… | GET …   | …      | json| … | |  STAGE / BOARD
|                  | | … up to 5 rows                          | |
| [Apply filters]  | +-----------------------------------------+ |
| (rail scrolls    | footer note                                 |
|  inside max-     |                                             |
|  height if       |  Board is the first-viewport hero.          |
|  needed)         |  Rail must not exceed ~ first viewport.     |
+------------------+---------------------------------------------+
```

Desktop rules:

- **Do not** `position: sticky` the combined search+filters stack. That is the measured 971px cut-off.
- Search toolbar is **in document flow** at the top (not sticky, or sticky **only** the toolbar row if it stays ≤ ~120px including suggestions wrap).
- Filter rail: `align-self: start`, **compact density** (tighter fieldset gap, legends with less margin, 44px tap still). If the compact form still exceeds `calc(100vh - catalog-bar - toolbar - 32px)`, the **rail** (`overflow-y: auto`), not the page, scrolls the leftover checkboxes. The board remains visible in the first viewport.
- Board columns stay the current table grid. Horizontal overflow stays 0. `minmax(0, 1fr)` on the stage column.
- Skip link `#shortlist` unchanged. Optional in-toolbar text link to `#discover-filters` (“Refine by access”) is allowed; it must not hide filters.

### 3.2 Tablet 768×1024 (≤800 stack)

```
| KnowTheShape     origin wraps     [lang] |
+------------------------------------------+
| Need line                                |
| [ q ........................ ] [Search]  |  SEARCH ~ first band
| Try  chip  chip  chip                    |
+------------------------------------------+
| Shortlist with Access Evaluation         |
| 5 of 9 · at most 5                       |  STAGE immediately
| +--------------------------------------+ |
| | identity | slot0 | p | fmt | seen    | |  table still OK at 768
| | row 1 …                              | |  board-head visible
| | row 2 …                              | |
| | … 5                                  | |
| +--------------------------------------+ |
| footer note                              |
+------------------------------------------+
| Access   □ Open □ Key □ …                |  FILTERS below board
| Region   □ …                             |  fully expanded
| Category □ …                             |  no <details>
| [Apply filters]                          |
+------------------------------------------+
```

Success bar (from the audit): **board top must leave the ~1229px class**. Target: board (or stage title) in the first viewport after the toolbar — roughly **< 280px** from the top of `.workbench`, not >1000px. Instrument height no longer sits above the stage.

768 is **not** the stacked-card breakpoint. Keep the ledger table; the defect at 768 was **order**, not 2×2 crush.

### 3.3 Mobile 390×844 (≤640 cards)

```
| K  origin may wrap     [lang] |     overflow-x: 0
+--------------------------------+
| Need                           |
| [ q ............... ]          |    SEARCH
| [Search]                       |
| Try                            |
| chip                           |
| chip                           |
+--------------------------------+
| Shortlist with Access          |
| Evaluation                     |    STAGE (ja / zh wrap OK)
| 5 of 9 · at most 5             |
| +----------------------------+ |
| | [icon] Arrival and Dep.    | |
| | sample tag                 | |
| | one-line use               | |
| | HK  Transport  Open        | |
| |----------------------------| |
| | How to start               | |    LABEL ABOVE VALUE
| | GET schedule.php · no key  | |
| |----------------------------| |
| | Required params            | |    eval spine, one field
| | line, sta                  | |    per full-width block
| |----------------------------| |
| | Format                     | |
| | XML                        | |
| |----------------------------| |
| | Last checked               | |
| | docs 2026-11-15            | |
| |----------------------------| |
| | How to start (extra) …     | |    extras after spine
| | Clarity …                  | |
| | provider · id              | |
| +----------------------------+ |
| | … rows 2–5 same card       | |
+--------------------------------+
| Access □ …                     |    FILTERS last
| Region □ …                     |
| [Apply filters]                |
+--------------------------------+
```

390 rules:

- `.board-head` stays **display: none** (headers live on each card).
- `.ledger-row` is **one column**: `grid-template-columns: minmax(0, 1fr)`. **Not** `1fr 1fr`.
- Each `.cell` is a stacked pair: `.eval-k` / `.eval-k-shared` **static and visible**, then `b` on the next line. Slot-0 hybrid labels stay visible (they already are); aligned cells **un-clip** labels the same way.
- Identity spans the card first (eval spine after identity, before extras). Extras remain secondary so the four evaluation fields read as a spine, not a prose dump mixed into a 2×2.
- `.board { overflow-x: clip; }` (or `hidden`). `overflow-wrap: anywhere` already on values. No min-widths that force a horizontal scrollbar at 390 or 320.
- Catalog bar may grow when origin wraps (audit: ~166px). Do not restyle the shell; accept the wrap.

---

## 4. Module map (CSS + thin markup)

Prefer **globals.css** and a **small DiscoverView sibling split**. Do not restyle Detail, API Starter, or AppShell catalog chrome.

| Module | Role | Change |
|---|---|---|
| `DiscoverView.tsx` | Workbench composition | Split need+search form and filter form into **two siblings** of `.stage`. Add `id="discover-filters"` on the filter form. Keep both forms `method="get"`, same `action`, same `name`s, hidden `q`. No new client state. |
| `DiscoverEvalRow.tsx` | Row cells | Markup stays Link + identity + cells + extras. Optional: a class on the eval stack (`eval-spine`) if CSS needs a hook. **No** new labels, tones, or slot-0 logic. Hybrid slot-0 unchanged. |
| `discover-page-model.ts` | Data | **No change.** 5-cap, URL params, copy, suggestions (English freeze) stay. |
| `AppShell.tsx` | Catalog density | **No change.** Skip link `#shortlist` already correct for stage-first. |
| `web/src/app/globals.css` | Layout + board | Named grid areas; unstick combined instrument; compact rail + optional rail scroll; ≤800 stack order; ≤640 single-column stacked cards; `min-width: 0` / overflow clip. Reuse existing forest tokens (`#176c55`, `#f7faf6`, `#c5d4c8`, 8px/12px radii, 44px controls). |
| Tests | Freeze + composition | Extend Discover view/page tests only as needed to assert **DOM sibling order** (search, stage, filters) or a CSS-contract comment. Do **not** change `searchSources` tests. |

### CSS contract (implementation hint, not code to paste as a feature)

- `.workbench` always uses named areas `search`, `filters`, `stage`.
- `>800px`: search spans both columns; filters | stage.
- `≤800px`: one column, areas in order search → stage → filters. `.instrument` must not recreate a single-column “filters then board” stack.
- `≤640px`: kill 2×2 `.ledger-row` template; stacked label/value; un-clip `.eval-k-shared`; identity `grid-column: 1`.
- Compact rail: reduce `.instrument-filters` gap and legend margin **only in the wide rail**, not by removing fieldsets or collapsing them.

### What we refuse (vs Candidate C)

| Candidate C (not this file) | Candidate D |
|---|---|
| Keep workbench; hide filters behind disclosure | Keep filters **open**; move them **after** the board on narrow |
| Same DOM order, visibility change | **Grid-area / sibling** order change |
| Desktop shortens density inside the old instrument | Desktop **splits** toolbar from rail so sticky height cannot eat the board |

---

## 5. Rationale

**Access-first (D-014 / Discovery Bridge).** The job is shortlist evaluation, not filter-tree literacy. The audit showed the filter tree consuming the entire first viewport on tablet/phone. Reordering is the smallest honest fix: the person still has every checkbox; they meet them after the five candidates.

**CSS over widgets.** GET forms already work. Grid areas preserve shareable URLs, no client filter state, no disclosure keyboard extras, no “Filters (n)” badge that would invite JS. `display` and `grid-template-areas` are enough.

**Desktop rail, not desktop burial.** A left rail still matches “instrument beside board” for comparison work on a wide screen. The failure was **sticky height**, not the existence of a rail. Splitting search into a toolbar and capping/scrolling **only the filter form** keeps Access Evaluation in the first 900px.

**Stacked cards only where the 2×2 fails.** Audit: 768 overflow-X was 0; 390 2×2 was readable but dense. Forcing cards at 768 would throw away a working table. Cards at ≤640 give label-above-value without horizontal min-tracks of `5.5rem`.

**Freeze.** Composition CSS does not touch `q` / `region` / `category` / `access`, 5-cap, hybrid slot-0, catalog shell, Detail, or `searchSources`. Truth labels stay on rows.

**Distinctiveness.** If an implementation still wraps search+filters as one grid item, or hides filters until a summary click, it is no longer Candidate D.

---

## 6. Non-goals

- Filters-as-disclosure, off-canvas, modal, or sticky “Filters” FAB.
- Changing `searchSources`, URL param names, 5-cap, hybrid slot-0 semantics, or suggestion locale freeze.
- Detail page / API Starter restyle.
- AppShell catalog-bar redesign (origin wrap is accepted).
- New forest/lime palette, new typefaces, accounts, MCP, proxy, invented verification.
- Claiming a source is live because the board moved up.
- Sticky filter rail that is still taller than the first viewport.
- Horizontal board scroll as a “solution” for eval fields.
- Keeping `grid-template-columns: 1fr 1fr` on `.ledger-row` at ≤640px.
- React state for layout order (CSS grid only).

---

## 7. Acceptance (for a later implementer / Arena judge)

Measured in the same spirit as `audit-2026-11-15.md`:

1. **768×1024.** Stage/board top is in the first viewport; full filter tree is **below** the board, expanded. Overflow-X 0.
2. **390×844.** Same order. Eval fields are stacked label-above-value cards. Board overflow-X 0. Page overflow-X 0.
3. **1440×900.** Search toolbar + board start visible without scrolling past a 971px sticky instrument. Filter rail may scroll internally. Board overflow-X 0.
4. **Freeze.** Default 5-cap; `?q=` still drives search; `access=Key` still checks Key; empty query keeps the instrument; `/en` `/ja` `/zh-Hant-HK` titles still wrap without overflow.
5. **Structure.** No `<details>` / disclosure around filters. DOM: search module, then stage, then filters (wide screen uses CSS to sit filters beside stage **under** the toolbar).

---

## 8. Design-token lock (existing, not new)

Reuse: page `#eef3ee`, ink `#17231f`, muted `#24382f`, line `#c5d4c8`, surface `#f7faf6`, action `#176c55`, lime mark `#d9f36a`, control height 44px, board radius 12px, field radius 8px. Candidate D spends its one bold choice on **order**, not decoration.
