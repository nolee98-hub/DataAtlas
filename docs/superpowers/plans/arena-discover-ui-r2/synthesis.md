# Arena 2 synthesis

**Base.** Candidate C (filters-as-disclosure) — [Candidate C](88c6f8bd-6256-4526-8208-2bef03cc3387)  
**Loser.** Candidate D (stage-first stack) — [Candidate D](74a40d33-39dd-47fb-b1db-8cf4f3635c8f)

**Why C.** Audit showed ≤800px buries the board under ~11 checkboxes. A closed Filters disclosure puts search + Access Evaluation in the first viewport without forcing a long open filter block below five rows.

## Grafts from D

1. **Desktop split.** Full-width search toolbar + compact filter rail. Do not sticky a 971px search+filters stack.
2. **Rail scroll.** If the compact rail still exceeds the first viewport, `overflow-y: auto` on the rail only.
3. **Named areas optional.** Prefer splitting search / filters / stage as siblings under `.workbench` so CSS can place them (C’s disclosure still wraps the filter form).

## Shared (both)

≤640px stacked eval cards with label above value. Zero horizontal overflow. Freeze list intact.
