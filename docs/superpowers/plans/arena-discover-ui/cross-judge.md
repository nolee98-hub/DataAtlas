# Arena cross-judge — Discover UI composition

**Role:** Readonly scoring. **Date:** 2026-11-15.

**Product constraint (Job clarity):** Amended D-014 — Access-first Evaluation primary; thin Connection Guidance; General Directory secondary. Discovery Bridge still starts from a plain-language need.

**Candidates:**

- **A** — Search-primary (`candidate-a/design.md`)
- **B** — Access-eval-primary (`candidate-b/design.md`)

---

## 1. Score table (1–5)

| Criterion | A | B | Notes |
| --- | ---: | ---: | --- |
| **1. Job clarity** | 4 | **5** | **A:** Removes dashboard chrome; clear need → shortlist sequence; search field owns the first viewport (wireframe: shortlist title peeks below). Matches “plain-language need” but **de-emphasizes Access Evaluation in the optical center**, which D-014 weights against. **B:** Shortlist board is the first-viewport hero; search/filters are a quiet instrument feeding the stage; principle “if search were removed, the first viewport still explains the product” aligns with **access-eval-primary**. Need remains via GET in the rail/toolbar without a campaign H1. |
| **2. Freeze compliance** | **5** | 4 | **A:** `DISCOVER_FIELDS`, `SHORTLIST_CAP` + test lock, 5-cap union, single `publicLabel`, catalog origin line, no `shortlistResultsCopy`, GET-only, explicit non-goals. **B:** Same freeze surface (GET params, limit 5, one truth label, origin honesty). **−1:** shared `columnHeaders` on a mixed sample/curated list; wireframe uses “App success / Overall” — weaker than A’s explicit rejection of a lying slot-0 header. |
| **3. Access Evaluation scan** | 4 | **5** | **A:** Four-value horizontal band, no fifth column, extras under band; per-cell keys avoid false header. Desktop puts filters in the shortlist band beside rows — some chrome competition with identity + ledger. **B:** Instrument vs stage split; board + column guides; one header row for compare scan; duplicate `card-right` label removed. Optimized for **field-wise comparison**, the primary MVP job. |
| **4. Implementation fit** | **5** | 4 | **A:** Thin module map (`model.ts`, `DiscoverPage`, `AppShell` `chrome` union, delete `SourceCard`, scoped `.discover` CSS, one `.shell` media guard); private stages prevent reorder regressions. **B:** Comparable files (`discover-page-model`, `DiscoverView`, `density="catalog"`), but workbench grid, sticky instrument, board rules, and optional `role="table"` add layout/AT surface without new runtime — slightly larger CSS/composition cost. |
| **5. Distinctiveness** | 4 | **5** | **A:** Anti-default (no search card, lime only K + submit, underline field, row lines not cards) — still reads partly like a **search-led** product surface. **B:** “Ranger field sheet” board, lime as row cursor, one sheet not five cards — more idiosyncratic and on-brand for an **evaluation log**, not AI SaaS hero + card grid. |
| **6. Responsive path** | **5** | 4 | **A:** Explicit 320 / 768 / 1024 / 1440 table; search stage always first; filters never above field; ledger stack rules with labels visible. **B:** Credible collapse (toolbar, Filters disclosure, 2×2 cells at 320). **−1:** filter discoverability at 768 depends on disclosure; less spelled out than A for preserving search + filters without losing eval. |
| **Total** | **27** | **27** | Tie on raw sum; **Job clarity is weighted toward B** per D-014 → **B wins on product-aligned criteria** (job clarity, eval scan, distinctiveness). |

### Per-criterion evidence (brief)

**A — Job clarity (4):** `DiscoverPage` fixed order `SearchStage` → `ShortlistStage`; mast `chrome="search"` drops sidebar/crumb/MVP block; rationale names dashboard debt. Search title 28px is hero; shortlist title 18px below fold on short windows.

**B — Job clarity (5):** `DiscoverPageModel`: `instrument` + `stage`; desktop wireframe puts eval grid in optical center; rejects search-primary as “current debt.”

**A — Freeze (5):** Types encode 4-tuple ledger, capped count arm, `catalogOrigin` kind, builder-only chip policy.

**B — Freeze (4):** Builder owns deduped truth; freeze table matches A; column header sketch risks slot-0 label stability on mixed lists.

**A — Eval scan (4):** `ShortlistRow` maps `ledger` 4-tuple; no shared header; filters adjacent to list on desktop.

**B — Eval scan (5):** Shared headers + vertical rules; extras under identity; instrument sticky left — eval strip not buried in cards.

**A — Implementation (5):** Single composition call site; `SourceCard` deletion; minimal i18n churn.

**B — Implementation (4):** `density` additive default; similar builder depth; more grid/sticky CSS.

**A — Distinctiveness (4):** Token table forest/lime/truth amber; principles ban card-kit rows.

**B — Distinctiveness (5):** Board ground, rule color, lime hairline hover; self-critique vs search-hero and card kit.

**A — Responsive (5):** Full breakpoint matrix; 44px touch targets at 320.

**B — Responsive (4):** Narrow instrument + board; 2×2 eval; less detail on filter parity across breakpoints.

---

## 2. Recommended base

**Use Candidate B (access-eval-primary) as the composition base.**

**Rationale:**

1. **D-014 weighting:** Access-first Evaluation is the primary MVP direction. B makes the aligned eval shortlist the first-viewport hero and treats search as an instrument — the correct hierarchy for “compare before you connect.”
2. **Discovery Bridge outcome:** Up to five candidates with eval fields and thin connection guidance still appear; B optimizes the step builders care about after a need is expressed (scanning params, success, format, evidence across rows).
3. **Eval scan (rubric #3):** The workbench stage + column spine matches the product job better than A’s search-led vertical, even though A is stronger on wire-level freeze pedantry for slot-0 headers.
4. **Distinctiveness:** The single board ledger differentiates KnowTheShape from search-marketplace and generic card directories.

**Plain-language need:** B must not discard the need entry — keep GET search in the instrument (already in B). Grafts from A (below) restore narrative and honesty without reverting to a search hero.

---

## 3. Grafts from loser A (max 3)

Port these from **Candidate A** into a **B-base** synthesis:

1. **Honest slot-0 labeling on an aligned board**  
   Keep B’s shared headers for Required / Format / Checked (stable labels). For column 0, **do not** use a single header that implies one label for mixed lists. Graft A’s rule: per-row `.eval-k` for slot 0 (`App success` vs `Eval overall`) while retaining column alignment — A’s explicit rejection of a shared four-column header for slot 0.

2. **Compact “search stage” copy inside the instrument**  
   Graft A’s `DiscoverSearchModel` content order: support line, field, suggestions, then **caveat → catalog origin** under the controls (not a pre-board paragraph or 38px H1). Preserves Discovery Bridge “start from a need” and D-011 honesty without making the field the optical hero.

3. **`DISCOVER_FIELDS` + `SHORTLIST_CAP` contract in tests**  
   Graft A’s single exported field-name object, cap constant used as both `searchSources` limit and slice, and builder tests that lock capped vs open, empty union, four cells, and one truth label — tighter than B’s prose-only 5-cap mention.

---

## 4. Rejected ideas (do not synthesize)

| Idea | Source | Why reject |
| --- | --- | --- |
| Search field as first-viewport hero (28px title, field above fold, shortlist peeks) | A (core axis) | Conflicts with D-014 access-eval-primary; recreates search-landing optics B is designed to escape. |
| Desktop filters in the shortlist band beside row identity (200px rail inside list) | A layout | Competes with eval scan; B’s instrument rail keeps filters out of the board grid. |
| Shared four-column header including slot 0 on mixed lists | B (as-is) | Dishonest when curated vs sample rows differ on slot 0; use hybrid graft #1 instead. |
| Section registry / `sections[]` plugin | Both (rejected in both) | Caller can reorder; hero creeps back above eval. |
| Separate `DiscoverChrome` duplicating K tile + language | Both | Split ownership of brand chrome. |
| Filter pills between title and field or above rows | A (rejected) | Pushes field or first row down; wrong state ownership. |
| Keep workspace sidebar + shortened hero only | A (rejected) | Composition unchanged; field stays below fold. |
| `SourceCard` + `layout="ledger"` dual API | A (rejected) | Two ways to render a result. |
| Interactive sortable data grid | B (rejected) | Sort ≠ `searchSources` rank; scope creep. |
| Kanban lanes by access model | B (rejected) | Breaks field-wise comparison across the 5-cap shortlist. |
| Marketing H1 / eyebrow / Phase pill block before eval | Current + A support block | Dashboard debt; B correctly drops from Discover chrome (phase honesty via copy/bar, not pedagogy nav). |

---

## Decision summary

| Item | Choice |
| --- | --- |
| **Base** | **B** — access-eval-primary workbench |
| **Score (weighted)** | B preferred on Job clarity, Eval scan, Distinctiveness; A on Freeze pedantry and Responsive detail |
| **Synthesis** | B layout + instrument/stage + `density="catalog"` + three A grafts above |