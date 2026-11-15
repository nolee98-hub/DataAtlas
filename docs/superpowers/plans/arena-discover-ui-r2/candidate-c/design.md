# Candidate C — Filters as disclosure

Responsive composition for Discover (`/[locale]`). The workbench stays: instrument, then Access Evaluation stage. On viewports ≤800px the filter tree closes behind a native disclosure so search and the shortlist lead. On the desktop rail the same checkboxes stay visible, packed so the sticky instrument fits a first viewport and the board’s eval cells share that viewport.

This package is a sketch. It does not change application code.

Records in the wireframes are the existing sample fixtures (`recordKind: "sample"`). They are illustrative. This sketch does not treat them as live or verified.

## Job

A builder on a phone, a tablet, or a laptop describes a need, sees up to five Access Evaluation candidates, and only then opens filters. The primary action is **Search sources** (GET `q`). The secondary action is **Apply filters** (GET `region`, `category`, `access`, preserving `q`). The row is the way into a source.

The catalog shell, the forest and lime tokens, and the two GET forms stay. Boldness sits in one place: the filter tree is a closed instrument on a narrow screen and a short checklist on the desktop rail.

## Usage

Default visit, no query params. The page still builds one `DiscoverPageModel` and renders `DiscoverView` inside the catalog `AppShell`. `searchSources`, `SHORTLIST_CAP`, and `readDiscoverQuery` stay where they are.

What changes for the reader:

1. They read the need line and submit the search form, or follow a suggestion link. That form is always visible.
2. At ≤800px the next control is a disclosure named **Filters**. It is closed. The stage title and the first shortlist card follow it in the same viewport.
3. They open **Filters** only to change Region, Data category, or Access model, then press **Apply filters**. The GET navigation returns with the disclosure closed again. Checked labels are written into the summary, so the constraint stays visible while the board stays up.
4. At ≥801px there is no disclosure control. The three fieldsets are a two-column checklist in the rail. Search, Apply, and the first board row’s eval cells are in the first 900px-tall viewport.
5. At ≤640px each board row is one card. Identity, then the four eval fields stacked label-above-value, then the extra decision lines, then the provider line.

Active filters do not force the panel open. A URL such as `?q=Hong Kong transport arrivals&access=Key` still checks the Key box inside the form. On a narrow viewport the summary reads `Filters` plus `API key`. The shortlist above the fold is that one Key source. Opening the disclosure is how they change it.

Empty query (`?q=zzzz-no-match`) keeps the instrument, including the closed disclosure, and the existing empty panel under the stage title.

The skip link still targets `#shortlist`.

### Markup delta

`DiscoverView` remains a server component. One string is added to the model copy (`filtersToggle`). No client state, no `matchMedia` listener, no second form.

```tsx
<form className="instrument-filters" action={filters.action} method="get">
  <input type="hidden" name={filters.hiddenQueryName} defaultValue={filters.hiddenQuery} />
  <details className="filter-disclosure">
    <summary>
      <span className="filter-toggle-label">{filters.toggle}</span>
      {selectedDetail ? (
        <span className="filter-toggle-detail">{selectedDetail}</span>
      ) : null}
    </summary>
    <div className="filter-panel">
      {filters.groups.map((group) => (
        <fieldset key={group.name}>
          <legend>{group.title}</legend>
          {group.options.map((option) => (
            <label key={option.value} className="filter-option">
              <input
                type="checkbox"
                name={group.name}
                value={option.value}
                defaultChecked={option.checked}
              />
              {option.label}
            </label>
          ))}
        </fieldset>
      ))}
      <button className="search-btn" type="submit">
        {filters.apply}
      </button>
    </div>
  </details>
</form>
```

`selectedDetail` is derived while rendering, from options that are already `checked`:

- 0 checked: summary is the toggle word only.
- 1–3 checked: their labels, comma-separated, in group order (region, then category, then access).
- 4 or more: the first three labels, then a space and `+N` for the remainder.

The `<details>` element is emitted **without** the `open` attribute. Closed content is still part of the form, so a later Apply submits the checkboxes the server marked `defaultChecked`. The search form above it is unchanged, including the English suggestion links.

`filtersToggle` copy:

| Locale | String |
|---|---|
| en | Filters |
| zh-Hant-HK | 篩選 |
| ja | 絞り込み |
| zh-Hans | 筛选 |

Region and category option labels stay the English values already rendered (`Southeast Asia`, `Public data`, and the rest). Access labels stay the existing localized strings (`API key`, `需要 API 金鑰`, and the rest).

### Row order

`DiscoverEvalRow` keeps one link, the slot-0 split, and the same cells. Extras and the provider line move out of `.identity` so they are siblings that follow the four `.cell` nodes. Identity keeps the icon, name, truth label, use line, and meta tags.

Desktop and tablet place extras and the provider back under the identity column with grid lines. At ≤640px source order is the visual order:

1. Identity
2. App success (slot 0, label always in the cell)
3. Required
4. Format
5. Checked
6. Extras (how to start, access clarity, docs clarity, licence, coverage — whatever `decisionFields(..., "card")` already returned)
7. Provider and id

## Wireframes

Fold lines are for the audit viewports. Sample copy is `HK-MOB-002` from `web/src/data/sample-sources.ts`. Truth label stays Sample.

### 1440 × 900 — rail shortened, board beside it

Catalog bar is one row. Workbench columns stay `minmax(220px, 16rem)` and `minmax(0, 1fr)`. The disclosure summary is not shown. The panel is shown by the desktop CSS override, so the missing `open` attribute does not hide the checklist.

```
┌ catalog-bar ──────────────────────────────────────────────────────────────────────────┐
│ K  KnowTheShape          Catalog origin: sample-fallback — run npm run db:setup…   EN │
│    Access evaluation                                                                   │
└────────────────────────────────────────────────────────────────────────────────────────┘
┌ instrument (~16rem) ──────────────┬ stage ─────────────────────────────────────────────┐
│ Describe the data you need. This  │ Shortlist with Access Evaluation                   │
│ Phase 1 catalog shows up to five  │ Compare required params, application success…      │
│ matches with Access Evaluation    │ It does not call live APIs or verify publishers.   │
│ fields and thin connection steps. │ 5 of 9 sources matching your filters · at most 5   │
│                                   │ Sample fixtures remain labelled…                    │
│ [ Describe the data you need…   ] │ ┌ board ──────────────────────────────────────────┐ │
│ [ Search sources              ]   │ │              │          │ Required │ Format │ … │ │
│ Try                               │ │ Arrival and  │ Fail     │ route /  │ Pass   │ S │ │
│ Hong Kong open district data      │ │ Departure    │ without  │ stop     │ when   │ a │ │
│ Hong Kong transport arrivals      │ │ Board Feed   │ required │ required │ params │ m │ │
│ Population data for Japan         │ │ Sample       │ route/   │          │ valid  │ p │ │
│ Singapore                         │ │ HK Mobility  │ stop…    │          │ · JSON │ l │ │
│                                   │ │ API key      │          │          │        │ e │ │
│ Region            Data category   │ │ How to start …           │          │        │   │ │
│ [ ] Southeast     [ ] Public data │ └──────────────────────────────────────────────────┘ │
│     Asia          [ ] Mobility    │                                                       │
│ [ ] East Asia     [ ] Commerce    │  (first row’s four eval cells are inside this         │
│ [ ] South Asia    [ ] Climate     │   viewport; the rail ends above the viewport bottom)  │
│                   [ ] Business    │                                                       │
│ Access model                      │                                                       │
│ [ ] Open access   [ ] API key     │                                                       │
│ [ ] Commercial                    │                                                       │
│ [ Apply filters               ]   │                                                       │
└───────────────────────────────────┴───────────────────────────────────────────────────────┘
         ▲ instrument target ≤680px tall
```

The empty `.board-gap` and `.board-slot0` headers stay. Slot 0 still carries the visible “App success” label in the cell. Required, Format, and Checked still take their visible names from `.board-head` here. Shared labels in those three cells stay visually hidden.

### 768 × 1024 — disclosure closed, table kept

This width is inside the existing ≤800px single-column workbench and outside the ≤640px board stack. The board keeps five columns. The audit’s failure here was vertical: the board started near 1229px. With the tree closed, the board starts in this viewport.

```
┌ catalog-bar (origin wraps; measured ~166px) ─────────────┐
│ K KnowTheShape          [Language]                        │
│ Catalog origin: sample-fallback — run npm run db:setup…   │
└───────────────────────────────────────────────────────────┘

Describe the data you need. This Phase 1 catalog shows up to
five matches with Access Evaluation fields and thin connection
steps.

[ Describe the data you need…                          ]
[ Search sources                                       ]
Try  [Hong Kong open district data] [Hong Kong transport…]
     [Population data for Japan] [Singapore]

┌──────────────────────────────────────────────────────────┐
│ ▸  Filters                                               │  44px
└──────────────────────────────────────────────────────────┘

Shortlist with Access Evaluation
Compare required params, application success, format
integrity, and freshness evidence — all sample labels.
It does not call live APIs or verify publishers.
5 of 9 sources matching your filters · at most 5

┌ board (5 columns, no horizontal overflow) ──────────────┐
│ Arrival and Departure Board Feed          Fail   route  │
│ Sample · Show next-arrival times…         without /stop │
│ Hong Kong · Mobility · API key                          │
└─────────────────────────────────────────────────────────┘
        ▲ first eval row is inside the 1024px viewport
```

When the reader activates the summary, the panel opens in place: three legends, 11 checkboxes at 44px, then Apply filters. The board moves down until they close it or navigate. After Apply, the new document loads with the disclosure closed and the summary naming the selection, for example `Filters` / `API key`.

Empty results use the same instrument and replace the board with the existing dashed empty panel (`stage.emptyTitle`, `stage.emptyBody`).

### 390 × 844 — closed filters, stacked eval card

Same column as 768, plus the ≤640px board rules. `.board-head` stays hidden. The 2×2 cell grid is replaced by one column.

The fold mark is the budget for a **closed** disclosure and **no** checked filters (the audit’s default shortlist). Opening the tree spends the height on purpose.

```
┌ catalog-bar ~166px ──────────────────────────────────────┐
│ K KnowTheShape                                      EN   │
│ Catalog origin: sample-fallback — run npm run db:setup   │
│ for DB-backed mode.                                      │
└──────────────────────────────────────────────────────────┘
Describe the data you need. This Phase 1 catalog shows
up to five matches with Access Evaluation fields and
thin connection steps.
[ Describe the data you need…                        ]
[ Search sources                                     ]
Try
[ Hong Kong open district data                   ]
[ Hong Kong transport arrivals                   ]
[ Population data for Japan                      ]
[ Singapore                                      ]
┌────────────────────────────────────────────────────┐
│ ▸  Filters                                         │
└────────────────────────────────────────────────────┘
Shortlist with Access Evaluation
Compare required params… — all sample labels.
It does not call live APIs or verify publishers.
5 of 9 sources matching your filters · at most 5
┌ card ──────────────────────────────────────────────┐
│ ↗  Arrival and Departure Board Feed                │  ← fold on
│    Sample                                          │    an 844px
│    Show next-arrival times for selected Hong       │    screen sits
└────────────────────────────────────────────────────┘    in this card
  · · · card continues below the fold · · ·
│ Hong Kong   Mobility   API key                     │
│                                                    │
│ App success                                        │
│ Fail without required route/stop params — body     │
│ may still be HTTP 200 (illustrative).              │
│                                                    │
│ Required                                           │
│ route / stop (or equivalent) required; omit →      │
│ app fail (illustrative).                           │
│                                                    │
│ Format                                             │
│ Pass when params valid · JSON (illustrative).      │
│                                                    │
│ Checked                                            │
│ Sample label · 2026-11-12 (not a live re-probe).   │
│ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ │
│ How to start                                       │
│ Register for a sample key with the fictional       │
│ provider…                                          │
│ Access clarity                                     │
│ Illustrative: free registration and an API key.   │
│ Docs clarity                                       │
│ Illustrative: auth steps are summarised…           │
│ Licence                                            │
│ Licence unknown                                    │
│ Coverage                                           │
│ Selected routes and stops (illustrative)           │
│ Sample Hong Kong mobility listing    HK-MOB-002    │
└────────────────────────────────────────────────────┘
```

Each eval block is the short label, then the value on the next line, full card width. Extras use that same stack under a top border so the four ledger fields read first. The card is still one link. Nothing inside it is a second link (`decisionFields` already strips card hrefs).

Checked example at this width: summary grows by one wrapped line (`API key`) and the board shows the single matching sample row. The tree stays closed.

## Height budget

Figures use the audit’s catalog-bar measurement (~166px once origin wraps at ≤800px; ~64px when it stays one row) and the current control heights (44px search field, 44px buttons, 44px instrument checkboxes and suggestion links).

| Viewport | Today | This sketch, filters closed | Pass bar |
|---|---|---|---|
| 1440×900 | Instrument **971px**, sticky, bottom cut off. Board starts in view and competes with the tree. | Instrument **≤680px**. Catalog bar ~64 + workbench padding 20 + rail ≤680 = **≤764**, inside 900. Apply is on screen. First row eval cells are beside the rail. | Instrument height ≤680px. Apply’s bottom edge above y=900. |
| 768×1024 | Board top **~1229px**. Instrument **~867px**. | Need ~60 + search controls ~100 + wrapping suggestions ~80 (they fit more than one per row at this width) + summary 44 + stage preamble ~180 + bars and padding ~180. Board top **~640px**. | Board top < 1024. First ledger row intersects the viewport. |
| 390×844 | Board top **~1315px**. Eval cells in a ~156px 2×2. | Suggestions stay wrapped at 44px (four long English chips, ~200px). Board top **~790px**. About one card-head (name, Sample, use line) is in view. The stacked eval spine is the next text in that card. | Board top < 844. Page overflow-x is 0. Board overflow-x is 0. |

Desktop pieces inside the 680px cap:

| Block | Height |
|---|---|
| Need line, 3 lines at 13px in a 16rem rail | ~60 |
| Search field + submit | 44 + 44 |
| Four suggestion links, min-height 32, stacked because the labels are long | ~140 |
| Region, 2 rows × 32, plus legend | ~85 |
| Data category, 3 rows × 32, plus legend | ~120 |
| Access model, 2 rows × 32, plus legend | ~85 |
| Apply | 44 |
| Form gaps | ~40 |
| **Sum** | **~660** |

A label that wraps (“Southeast Asia” in the 220px minimum rail) grows that row. The cap is a ceiling of 680, with wrapping included. The rail does not get an inner scrollbar.

Narrow pieces that buy the fold back: 11 checkboxes × 44px plus legends and Apply leave the document until the summary (44px, or two lines when selections wrap) is all the filter tree costs.

## Module map

CSS and a thin markup change. No new runtime module, no new CSS file, no change to `AppShell`.

| Module | Change |
|---|---|
| `web/src/components/discover/DiscoverView.tsx` | Wrap the three fieldsets and the Apply button in `details.filter-disclosure` > `summary` + `div.filter-panel`. Hidden `q` stays the first control in `form.instrument-filters`. Build `selectedDetail` inline. |
| `web/src/components/discover/DiscoverEvalRow.tsx` | Move `ul.extras` and `p.provider` so they follow the `.cell` elements inside `a.ledger-row`. |
| `web/src/i18n/message-types.ts` and `en`, `zh-Hant-HK`, `ja`, `zh-Hans` catalogs | Add `discover.filtersToggle`. |
| `web/src/components/discover/discover-page-model.ts` | Pass `toggle: copy.filtersToggle` through `instrument.filters`. No change to `DISCOVER_FIELDS`, option values, or `searchSources` inputs. |
| `web/src/app/globals.css` | Rules below, in the existing workbench section. |
| `web/src/components/discover/DiscoverView.test.ts` | Assert the disclosure, the GET contract, the summary text, and the row source order. |

### Desktop, `min-width: 801px`

```css
.filter-disclosure:not([open]) > .filter-panel {
  display: grid !important;
}
.filter-disclosure > summary {
  display: none;
}
.instrument .suggestions {
  gap: 2px 0;
}
.instrument .suggestion {
  min-height: 32px;
  padding-top: 2px;
  padding-bottom: 2px;
}
.instrument-filters fieldset {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap: 8px;
}
.instrument-filters legend,
.instrument-filters .search-btn {
  grid-column: 1 / -1;
}
.instrument .filter-option {
  min-height: 32px;
  align-items: flex-start;
}
```

The `!important` on `.filter-panel` is the one exception in this sketch. The HTML rendering rule hides non-summary children of a closed `details`. A classed author rule with `!important`, scoped to `min-width: 801px`, shows that one panel on the rail. Fieldsets, checkboxes, and Apply stay in the tab order. The summary is `display: none`, so it is not an invisible tab stop.

`min-height: 32px` on the rail meets the 24px AA target size with the existing gap. The 44px minimum stays in force at ≤800px, where the checklist is touch.

### Narrow, `max-width: 800px`

Keep the current single-column `.workbench`, static `.instrument`, and 16px workbench padding.

```css
.filter-disclosure > summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid #c5d4c8;
  border-radius: 8px;
  background: #f7faf6;
  color: #17231f;
  cursor: pointer;
}
.filter-disclosure > summary::before {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 6px solid #17231f;
  flex: none;
}
.filter-disclosure[open] > summary::before {
  transform: rotate(180deg);
}
.filter-toggle-detail {
  color: #176c55;
  min-width: 0;
  overflow-wrap: anywhere;
}
.filter-panel {
  display: grid;
  gap: 8px;
  padding-top: 8px;
}
```

`summary { display: flex }` drops the native marker in Chromium and WebKit, so the triangle is the `::before` triangle in `#17231f` on `#f7faf6`. The word Filters is the accessible name; the triangle is extra shape. `prefers-reduced-motion: reduce` sets that transform to `none` and the open summary uses a second border rule that points up (border-bottom triangle, border-top 0). The panel itself does not animate.

Focus uses the existing `.instrument :focus-visible` outline (`2px solid #176c55`, offset 2px) on the summary, checkboxes, and Apply button.

### Board, all widths, plus the existing `max-width: 640px` block

Base row, after extras leave the identity column:

```css
.extras {
  grid-column: 1;
  grid-row: 2;
  margin: 8px 0 0;
}
.ledger-row .provider {
  grid-column: 1;
  grid-row: 3;
}
```

Inside the existing `@media (max-width: 640px)` block, replace `grid-template-columns: 1fr 1fr` on `.ledger-row`:

```css
.ledger-row {
  grid-template-columns: 1fr;
}
.identity,
.cell,
.extras,
.ledger-row .provider {
  grid-column: 1 / -1;
  grid-row: auto;
}
.cell {
  display: grid;
  gap: 2px;
}
.eval-k,
.extras .eval-k {
  display: block;
  font-size: 12px;
  font-weight: 550;
  color: #24382f;
}
.extras {
  margin: 8px 0 0;
  padding-top: 8px;
  border-top: 1px solid #c5d4c8;
}
.extras li {
  display: grid;
  gap: 2px;
}
```

Keep `board-head { display: none }` and the rule that returns `.eval-k-shared` to normal flow at this breakpoint. Slot 0’s label was already visible; Required, Format, and Checked become visible because their header row is gone. One column means those labels sit above the value rather than beside a 156px neighbour.

`.board` keeps `overflow-x: auto` as a safety valve. The stacked grid has a 1fr column and `minmax(0, …)` is not required there; `.cell b` already has `overflow-wrap: anywhere`. Acceptance is still overflow 0 on the page and on `.board`.

### Behaviour to leave on the current selectors

- `.workbench` two columns from the default rule; one column from `max-width: 800px`.
- `.instrument { position: sticky; top: 12px }` at ≥801px, `position: static` at ≤800px.
- Both forms `method="get"`. Names stay `q`, `region`, `category`, `access`.
- Suggestion anchors stay English and keep clearing other params by linking to `?q=` only.
- Catalog bar, skip link, language switch, and source detail are untouched.

## Rationale

The audit’s narrow failure is order and height, not a missing filter. At 768 and 390 the workbench is already one column and overflow-x is already 0. The board sits past 1200px because the instrument spends ~11 × 44px on checkboxes before the stage. Closing that tree behind the summary removes that block from the default path. Search stays first because the job is still “describe a need, then read the shortlist.” Filters stay in the instrument, under search, which is the workbench order this candidate keeps.

A native `details` element is the disclosure. Enter and Space toggle it, the accessible name is the summary text (toggle word plus any selected labels), and there is no focus trap. A full GET navigation remounts it closed, which matches “apply, then look at the board.” Writing the selection into the summary means a filtered URL still explains the shortlist without reopening the 11 checkboxes. Leaving `open` off when boxes are checked is deliberate: auto-opening would put the Key-filter case back below the fold, which is the defect.

The desktop failure is a sticky rail taller than the viewport. The bottom of the rail, where Access model and Apply sit, cannot scroll into view while `top: 12px` pins the search field. Shortening the rail is what makes sticky safe. Two columns inside each fieldset halve the 11-row stack; 32px rows replace 44px rows where the pointer is a mouse. The summary is removed from the desktop tab order so the rail is the checklist itself, with Region, Data category, and Access model as the visible legends. An inner `max-height` and `overflow: auto` on the rail would hide Access model in a nested scroller. That repeats the audit bug inside the instrument, so the rail stays as tall as its content and the content is shortened until it fits.

The ≤640px board is already free of horizontal overflow. The clarity failure is the 2×2 of long sentences and the extras sitting in the identity block as wrapped key/value pairs. One column, label above value, eval cells before extras, gives App success → Required → Format → Checked a single reading spine. The header row stays hidden at this width because each cell now carries its own label. From 641px to 800px the five-column board stays: the audit said those columns were not crushed, and stacking there would throw away a readable table.

Zoom to 200% at 1440 CSS pixels lands in the ≤800px layout, so the disclosure appears and the two-column checklist does not have to survive a 220px rail at double type size. That is the intended fallback.

Tokens stay the ones already on this page: paper `#f7faf6`, line `#c5d4c8`, ink `#17231f`, label `#24382f`, link green `#176c55`, focus ring the same green. The summary is a field, the same shape as `.instrument-field`, not a new button style. Selected labels use the link green so a constraint is visible in the summary without a badge.

## Accessibility

- Summary name is text. The count of extra selections is the `+N` suffix in that name.
- Target size is at least 44×44px for the summary, search field, search submit, suggestion links, open-panel checkboxes, and Apply at ≤800px.
- Desktop checklist rows are at least 32px tall. Focus rings stay 2px `#176c55`.
- The disclosure adds no keyboard handler and no trap. Tab order at ≤800px: skip link, search field, search submit, suggestions, summary, then the stage row links. With the panel open, the checkboxes and Apply sit between the summary and the rows.
- Tab order at ≥801px: skip link, search field, search submit, suggestions, the eleven checkboxes, Apply, then the row links.
- Contrast uses existing ink and green on `#f7faf6`. The triangle is `#17231f`.
- `prefers-reduced-motion: reduce` drops the marker rotation. The panel does not animate in either mode.
- The board keeps `role="table"`, the header row, and `evalAria` on the link. At ≤640px the header is visually hidden and the in-cell labels are the visible names.
- Empty and shortlist stages both keep the disclosure. The empty panel stays a `role="status"` under the stage title.

## Verification the implementer owes

Same method as the audit: device metrics at 1440×900, 768×1024, and 390×844, plus the locale routes.

- Instrument `getBoundingClientRect().height` ≤ 680 at 1440×900, and the Apply button’s bottom is above 900.
- At 768 and 390, with no filter params, `details` is closed and the board’s top is less than the viewport height.
- `document.documentElement.scrollWidth === clientWidth` and the board’s overflow-x is 0 at all three widths.
- At 390, a shortlist row shows one column: identity, four eval blocks with label above value, extras under a divider. It does not use `1fr 1fr` for those cells.
- GET still round-trips `q`, `region`, `category`, and `access`. The 5-cap line still renders. Suggestion chips stay the four English strings. `/en`, `/ja`, `/zh-Hant-HK`, and `/zh-Hans` render the toggle word from the table above.
- Keyboard: at 1440, Tab from Search sources lands on a suggestion or a region checkbox, and the summary is not focused. At 390, Tab lands on the summary, Enter opens the panel, and the next Tab reaches the first checkbox.
- Detail pages and `AppShell` workspace chrome are unrevised.

`DiscoverView` tests to add beside the ones already there: the filter form still contains the hidden `q` input and the three checkbox names; `details.filter-disclosure` has no `open` attribute; the summary contains `Filters`; a model with Key checked puts `API key` in the summary; each ledger row’s `ul.extras` follows the fourth `.cell`.

## Non-goals

Left unchanged:

- `searchSources`, `DISCOVER_FIELDS`, checkbox values, the hidden `q` on the filter form, the 5-cap, hybrid slot-0 (empty `.board-slot0` header, visible label on the first cell, shared labels on the other three until 640px).
- Truth labels, sample and verified caveats, suggestion chip language, catalog-origin copy, the catalog density shell.
- Source detail, API Starter, and connection guidance.
- Reordering the stage above the instrument. Search, then the filter control, then the stage.
- A persistent open tree on narrow viewports, a sticky search bar, and an inner scrollport on the rail.
- New visual system, new typeface, accounts, MCP, proxy, payments, or any claim that a sample row is live or verified.
- Translating the English region and category values. The toggle word is the only new string.
