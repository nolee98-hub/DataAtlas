# Filter and sort

The user narrows the six sample listings by category, verification flag, or sort order, and can clear those filters.

## Sub-features

- `filter-category` — sidebar category "Mobility" checks that category and shows only mobility cards.
- `filter-verified` — "Verified only" hides listings whose sample flag is not checked.
- `sort-name` — "Name: A–Z" orders the visible cards by name.
- `filter-clear` — "Clear all" restores the unfiltered list.

## How to get to it (user POV)

- Category buttons under "Browse by" on the first screen.
- "Verified only" checkbox in the filter column.
- "Sort: Relevance" dropdown above the cards.
- "Clear all" in the filter heading.

## Driving it with the IDE browser

Preconditions: doctor passed. Query field empty so text search does not hide rows.

- `filter-category`: Click `[data-category="Mobility"]`. The only card is `SG-MOB-001`.
- `filter-verified`: Check `#verified`. Cards `ID-COM-023` and `MY-BIZ-004` are absent. At least one remaining card is visible.
- `sort-name`: Set `#sort` to `name`. The first visible card title is alphabetically first among the visible set.
- `filter-clear`: Click `#clear`. `#resultCount` reads `5 of 6 sources` and `#query` is empty.

## Gotchas

- "Verified" on a card is a sample flag, not a technical check. The proof is which cards remain, not a live-status claim.
- Clear all unchecks filter boxes and empties the query. It does not reset the sort control.
- If a previous search left text in `#query`, category proofs fail for the wrong reason. Clear the field first.
