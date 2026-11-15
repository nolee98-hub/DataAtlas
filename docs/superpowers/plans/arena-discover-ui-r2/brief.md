# Arena 2 brief — Discover responsive composition

## Goal

Fix measured hierarchy and mobile board clarity from `audit-2026-11-15.md`. Keep freeze contracts.

## Required defects to solve

1. **≤800px.** Search + Access Evaluation shortlist must appear before the full filter tree (board was ~1200px below the fold).
2. **Desktop.** Sticky instrument must not be taller than a typical first viewport while competing with the board.
3. **≤640px.** Board stays free of horizontal overflow. Eval fields read as clear stacked row/cards (label above value), not a cramped 2×2 of long prose.

## Forced candidate axes

- **Candidate C — Filters-as-disclosure.** Keep workbench. Collapse filters behind a details/summary or “Filters” control on narrow. Desktop shortens filter density.
- **Candidate D — Stage-first stack.** On narrow, order is search toolbar → stage/board → filters. Desktop may keep rail but with compact filters.

## Freeze

GET `q`/`region`/`category`/`access`, 5-cap, hybrid slot-0 labels, catalog density shell, no Detail restyle, no searchSources change.

## Deliverable per candidate

One `design.md` with usage sketch, wireframes for 1440 / 768 / 390, module map (CSS + thin markup preferred), rationale, non-goals.
