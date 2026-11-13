# Increment 4 — Implementation Plan Amendment Completion

**Date:** 2026-11-13  
**Status:** **Implementation Plan Amendments Complete — Awaiting Owner Final Review**  
**Authorization:** Owner message “Increment 4 Implementation Plan Amendments” (planning documents only).  
**Source of amendments:** [2026-11-13-increment4-implementation-plan-review.md](./2026-11-13-increment4-implementation-plan-review.md) §4.

This completion does **not** authorize Increment 4 implementation, migrations, VERIFIED records, or publication.

---

## 1. Files inspected

- `docs/superpowers/plans/2026-11-13-increment4-evidence-backed-curated-sources.md` (pre-amendment)
- `docs/superpowers/reviews/2026-11-13-increment4-implementation-plan-review.md`
- `docs/superpowers/specs/2026-11-13-increment4-evidence-backed-curated-sources-design.md`
- `docs/superpowers/specs/2026-11-13-increment4-design-errata-summary.md`
- `docs/product/project-status.md`
- Formal decisions D-011, D-014, D-024 (via decision-log / prior authority)
- `web/src/db/setup.ts` (confirms unconditional `delete(schema.evaluationRuns)`)
- `web/src/db/client.ts`, `schema.ts`, `migrate-sql.ts`
- `web/src/lib/types.ts`, `verification.ts`, `catalog.ts`
- `web/drizzle/0000_modern_red_wolf.sql`, `0001_evaluation_runs.sql`

## 2. Files modified or created

| File | Action |
|---|---|
| `docs/superpowers/plans/2026-11-13-increment4-evidence-backed-curated-sources.md` | Amended (all §4 items) |
| `docs/superpowers/reviews/2026-11-13-increment4-plan-amendment-completion.md` | Created (this file) |
| `docs/product/project-status.md` | Updated stage line if needed |

No application code, schema, migrations, tests, fixtures, design spec, Errata, or decision-log files were changed.

---

## 3. Mandatory amendments → plan location

| ID | Amendment | Plan section / task |
|---|---|---|
| A | Preserve curated evidence in `db:setup` | Task 6 (behaviour table + rewrite + preserve test); Global Constraints; Acceptance #4 |
| B | Composite FK required on PGlite and PostgreSQL; no soft fallback | Task 2 (relationship, steps 2–3, stop-and-report); Task 3 T6/T22; Acceptance #2 |
| C | Post-migration validation; no VERIFIED from migration | Task 2 Step 4; Acceptance #5 |
| D | Zod + migration + repos ship together | “Release coupling” section; Tasks 1–4 sequence; Acceptance risks table |
| E | New curated `published=false` | Global Constraints; Task 2 Step 1; Task 3 E-pub test; Tasks 6–7; Acceptance #6 |
| F | T11, tie-break, docs/terms drift, T23 | Task 1 test table; Task 4/8 T23; Test matrix section |
| G | Per-source Evidence Checklist (11 steps) | Section “Per-source Evidence Checklist”; Task 7 |

Nine-task structure retained.

---

## 4. Acceptance criteria added (highlights)

- Repeated setup preserves curated runs and checks (Task 6).  
- FK create + cross-source reject on both engines; else stop (Task 2).  
- Post-migration validation fails migrate/setup if integrity fails; zero public VERIFIED from migrate alone (Task 2).  
- Zod narrow and migration in one release; no intermediate contract skew (Release coupling).  
- Curated create never auto-publishes (Task 3 E-pub).  
- Checklist steps 1–11 required before `published=true` (Task 7).  
- Plan-level Acceptance criteria list expanded to items 1–10.

---

## 5. Tests added to the plan (including T11 / T23 traceability)

| ID | Origin definition | Expected result | Task | Level |
|---|---|---|---|---|
| **T11** | Design §8: “Evaluation overall FAIL + complete check in window → Trust VERIFIED **and** evaluation FAIL both visible” | Trust `VERIFIED`; eval status remains `FAIL` | 1 | Unit |
| **Tie-break** | Design §3: order `checked_at` → `created_at` → `id` DESC | Correct representative check | 1 | Unit |
| **Docs/Terms drift** | Review §4 / owner F: changed docs/terms must not silently keep invalid VERIFIED | Live URL ≠ snapshot ⇒ not `VERIFIED` (`STALE` or `OBSERVED`) | 1 | Unit |
| **T23** | Design §8: “First public list → No OBSERVED curated; no HT-13 public” | Public list excludes OBSERVED curated and HT-13 | 4 and/or 8 | Unit/E2E |
| T18 / T19 / T20 | Design §8 | As design | 1 / 3 | Unit/Integration |
| Setup preserve | Owner A | Curated rows survive two setups | 6 | Integration |
| E-pub | Owner E | Create ⇒ `published=false` | 3 | Integration |
| FK probe | Owner B | Cross-source rejected both engines | 2 | Probe |

---

## 6. Per-source Evidence Checklist

Documented in the plan for MTR, Citybus, C&SD, TD CSV, and Hospital Authority as steps 1–11 (candidate → publisher → docs → licence → notes → BYOK observation → same-source run → Bar B → freshness → complete check → explicit publish). Candidate list or desk research alone cannot publish VERIFIED.

---

## 7. Unresolved technical questions

None that block **plan** completeness. Implementation-time only:

- Re-confirm composite FK after writing real `0002` SQL on the project’s existing `.data/pglite` and any Postgres instance.  
- If FK creation fails on a target engine, stop and report (plan forbids weakening).

Optional owner item (unchanged): formalize Bar B in the decision log.

---

## 8. Confirmation

**No implementation files were changed.** No schema, migration, test, fixture, VERIFIED record, publication, or decision-log edit occurred under this authorization.

---

## Conclusion

**Implementation Plan Amendments Complete — Awaiting Owner Final Review**

Next gate: owner final review of the amended plan, then a **separate** explicit authorization for Increment 4 **implementation** if desired.
