# Discover UI synthesis

**Base:** Candidate B (access-eval-primary) — [Candidate B](9a204722-ccc9-4ced-8d28-329ab36736a0)  
**Loser:** Candidate A (search-primary) — [Candidate A](23728b39-287e-4af5-9165-8436a6d0755e)  
**Why base B:** Amended D-014 makes Access-first Evaluation the primary MVP job. B puts the eval board in the first viewport and demotes dashboard chrome. A’s search-hero axis restarts the marketing-first debt the upgrade is meant to fix.

## Rubric (orchestrator scores)

| Criterion | A | B | Note |
|---|---|---|---|
| Job clarity | 4 | 5 | B matches Access-first; A matches need→search first |
| Freeze compliance | 5 | 5 | Both keep GET / 5-cap / labels |
| Access Evaluation scan | 4 | 5 | B’s shared column headers win |
| Implementation fit | 4 | 4 | Similar module maps |
| Distinctiveness | 4 | 5 | Field ledger vs search landing |
| Responsive path | 4 | 5 | B’s toolbar collapse is explicit |

## Grafts from A into B

1. **`DISCOVER_FIELDS` + `SHORTLIST_CAP = 5`** single constants shared by parser, forms, and `searchSources` limit.
2. **`DiscoverLedger` as a 4-tuple** and empty vs non-empty rows as a typed union (no `rows.length === 0` guessed in JSX).
3. **Compact need line inside the instrument** (A’s search title/support/caveat condensed into the rail header) so plain-language need stays visible without a 38px marketing H1.
4. **Hybrid slot-0 labels** (cross-judge): shared board headers for Required / Format / Checked; per-row `.eval-k` for slot 0 on mixed sample/curated lists so the header never lies as “App success” vs “Eval overall”.

## Rejected

- A’s search-as-optical-hero first viewport.
- Separate `DiscoverChrome` component beside AppShell (split ownership).
- Section registry / sortable data-grid.
- Restyling Source Detail or touching API Starter behavior.

## Ship shape

- `AppShell` `density="catalog"` on Discover; default workspace for Detail.
- `buildDiscoverPageModel` + `DiscoverView` (+ row presentational).
- One board, shared eval column headers, one truth label per row.
- CSS in `globals.css`; forest/lime/green tokens evolved, not replaced.
- Baseline freeze list remains the regression contract.
