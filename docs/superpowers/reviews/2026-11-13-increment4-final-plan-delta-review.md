# Increment 4 — Final Plan Delta Review

**Review date:** 2026-11-13  
**Kind:** Final evidence-based review of the **amended** Implementation Plan. Review-only.  
**Plan under review:** [2026-11-13-increment4-evidence-backed-curated-sources.md](../plans/2026-11-13-increment4-evidence-backed-curated-sources.md)  
**Not relied on alone:** [plan-amendment-completion.md](./2026-11-13-increment4-plan-amendment-completion.md) (checked against plan text)

---

## 1. Overall verdict

**APPROVE — Ready for Implementation Authorization**

The amended plan incorporates every mandatory item from the implementation-plan-review §4 with concrete behaviour, tasks, acceptance criteria, and tests. It is safe to hand to an implementation agent **after** the owner separately authorizes implementation.

**The amended Increment 4 Implementation Plan is technically ready for owner authorization. No implementation authorization has been granted by this review.**

One non-blocking cross-document debt remains (design §3 docs/terms bullet vs plan drift demotion). Resolve it during implementation Task 9 (or in the owner’s authorization note: “follow plan Task 1 drift rule; sync design §3”). It does not block plan approval.

---

## 2. Review of A–F

### A. Task 6 — Preserve Curated Evidence

**Sections inspected:** Architecture line 9; Task 6 behaviour table (lines 289–295); Steps 1–2; Acceptance; Test matrix “Setup preserve”; Acceptance criteria #4; repo `web/src/db/setup.ts` (still deletes all runs today — plan correctly names this as the bug to fix).

| Requirement | Plan evidence | Pass? |
|---|---|---|
| Do not delete curated evaluation runs | “**never** delete curated runs” | Yes |
| Do not delete verification checks for curated sources | “**never** delete `verification_checks` for curated sources” | Yes |
| Preserve evidence referenced by valid checks | Curated runs + checks preserved; preserve test inserts complete check | Yes |
| Fresh setup | Migrate; upsert samples; sample runs only; no curated VERIFIED | Yes |
| Repeated setup | Sample-scoped delete only; FK order for sample-linked checks | Yes |
| Sample reset scoped | `WHERE record_kind = 'sample'` or SAMPLE_SOURCES ids | Yes |
| FK deletion order | Delete sample-linked checks before sample runs if any | Yes |
| Regression test | Insert curated source+run+complete check; setup twice; still present unpublished | Yes |

**Conclusion:** Not vague. **Pass.**

---

### B. Task 2 — Composite Foreign Key

**Sections inspected:** Task 2 composite relationship block; Step 2 items 5–6; Step 3; soft-fallback ban; Task 3 T6/T22; Acceptance #2; prior PGlite probe in implementation-plan-review.

| Requirement | Plan evidence | Pass? |
|---|---|---|
| Real composite FK both engines | Required on PGlite and PostgreSQL; UNIQUE `(id, source_id)` + FK `(evaluation_run_id, source_id)` | Yes |
| Valid referenced key | Unique index on `evaluation_runs (id, source_id)` then FK | Yes |
| Cross-source rejected | Step 3 probe + Task 3 T6/T22 | Yes |
| Explicit enforcement tests | Task 2 probe both engines; Task 3 integration | Yes |
| No app-only soft fallback | “Soft application-only fallback is **forbidden**” | Yes |
| Stop condition | “Failure ⇒ stop”; “stop and report” | Yes |

Note: Step 3 says Postgres “when `DATABASE_URL` is available,” but Acceptance criteria #2 requires verification on **both** engines before done. That binds the implementer to obtain a Postgres check (e.g. Compose) before closing Task 2. **Pass.**

---

### C. Migration and Zod Contract Coupling

**Sections inspected:** Release coupling (lines 76–86); Task 2 Steps 3–4; Task 1 Step 4; Task 4 Step 5; risks table; `migrate-sql.ts` / dual `client.ts` architecture (compatible: same `0002` SQL via `_kts_migrations` on PGlite; Postgres via same files / drizzle-kit as already documented in setup).

| Requirement | Plan evidence | Pass? |
|---|---|---|
| Coordinated change | Tasks 1–3 one release; intermediate state forbidden | Yes |
| `verified` → curated without silent VERIFIED | UPDATE to curated; trust only from checks; validation forbids public VERIFIED | Yes |
| Sample remains labelled | Sample ids stay `sample`; fixtures unchanged | Yes |
| Migration validation fails safely | Fail migrate/setup if validation fails | Yes |
| No premature public VERIFIED | Zero public VERIFIED after migrate alone | Yes |
| Fits deploy/setup | In-place `.data/pglite` + Postgres when used | Yes |

Task document order (1 before 2) vs release sequence (migrate then Zod) is reconciled by the Release coupling section: same change set; migrate first within that set. Sample-only current DB makes Task 1-first locally safe. **Pass.**

---

### D. Publication Safety

**Sections inspected:** Global Constraints; checklist step 11; Task 2 Step 1; Task 3 E-pub; Task 4 Step 4; Task 6–7; Acceptance #6–7.

| Requirement | Plan evidence | Pass? |
|---|---|---|
| New curated `published=false` | Global + app/repo default; E-pub test | Yes |
| DB and app agree | Insert path sets false; samples stay published true | Yes |
| Create ≠ publish | E-pub + checklist step 11 | Yes |
| Evidence + explicit approval | Checklist 1–11; step 11 after VERIFIED | Yes |
| Migration does not publish | Post-migration validation; no complete checks created | Yes |
| UI/list needs trust **and** published | `published && trust===VERIFIED` | Yes |
| VERIFIED + `published=false` not public | Excluded by Task 4 filter | Yes |

**Pass.**

---

### E. Test Traceability

| ID | Original definition | Plan test | Match? |
|---|---|---|---|
| **T11** | Design §8: “Evaluation FAIL + fresh complete → VERIFIED + FAIL both visible” | Task 1: complete fresh + run `overall_status=FAIL` → Trust VERIFIED and eval remains FAIL | **Exact** |
| **Tie-break** | Design §3: `checked_at` → `created_at` → `id` DESC | Task 1 tie-break row | **Exact** |
| **Docs/Terms drift** | Owner F / review §4: no silent invalid VERIFIED | Task 1: live URL ≠ snapshot ⇒ not VERIFIED | **Exact** (stricter than design §3 bullet; see §4) |
| **T23** | Design §8: “No OBSERVED curated; no HT-13 public” | Task 4 acceptance + Task 8 table | **Exact** |
| Setup preserve | Review §4 A | Task 6 | Correct task |
| Composite FK | Review §4 B | Task 2 + Task 3 T6/T22 | Correct tasks |

**Pass.**

---

### F. Per-source Evidence Checklist

**Sections inspected:** Checklist table (steps 1–11); Task 7; five IDs named.

| Layer | Covered? |
|---|---|
| Research / candidate only | Step 1; explicit ban on list/desk notes as VERIFIED |
| Docs / publisher / licence | Steps 2–5 with field artifacts |
| Actual BYOK observation | Step 6; not server; not fabricated from markdown |
| Verification complete | Steps 7–10 |
| Explicit publication | Step 11 |

All five candidates listed. Each step has a verifiable artifact. **Pass.** No live probes performed in this review.

---

## 3. Cross-document consistency

| Topic | Consistent? | Notes |
|---|---|---|
| Trust vs Evaluation | Yes | Independent; T11 |
| `record_kind` sample\|curated | Yes | |
| 30/90, freshness_class, UTC | Yes | Global Constraints |
| `published=false` | Yes | |
| BYOK / no proxy / no accounts/MCP/payments | Yes | |
| Experiment 1 0/10 deferred | Yes | |
| HT-13 not first public five | Yes | |
| **Docs/Terms drift** | **Partial** | Design §3: field change alone does not change trust. Plan Task 1: demote from VERIFIED on snapshot mismatch. Owner F authorized the plan rule. **Implement plan; sync design §3 in Task 9.** |

No new product scope or D-numbers introduced by the plan.

---

## 4. Remaining technical risks

| Risk | Severity | Handling |
|---|---|---|
| Design §3 vs plan drift rule | Low | Sync in Task 9; follow plan until then |
| Postgres FK probe needs Compose/`DATABASE_URL` | Low | Acceptance #2 requires it |
| Real BYOK ops may yield fewer than five | Low | Plan already allows drop below five |
| Agent ignores Release coupling and ships Zod without migrate | Medium | Gate in PR review; Tasks 1–3 one release |

---

## 5. Required amendments

**None mandatory for plan approval.**

**Recommended (non-blocking) during implementation:**

1. In Task 9 / design sync, replace design §3 “Docs/Terms changes… does not by itself change trust” with the plan Task 1 drift rule (live URL ≠ snapshot ⇒ not VERIFIED).  
2. Optional clarity in Task 2 Step 3: “Postgres FK probe required before Task 2 acceptance (use Docker Compose `DATABASE_URL` if needed).” Acceptance #2 already implies this.

---

## 6. Implementation agent readiness

**Yes.** The plan can safely be handed to an implementation agent once the owner grants **implementation** authorization. File map, task order, tests, stop conditions, and ops checklist are sufficient.

---

## 7. Owner approval boundary

- This review **approves the amended plan as technically ready**.  
- This review **does not** authorize code, migrations, VERIFIED records, publication, or upstream probes.  
- Only the owner may authorize Increment 4 **implementation**.

---

## 8. Review execution record

### Files inspected

- `docs/superpowers/plans/2026-11-13-increment4-evidence-backed-curated-sources.md` (full amended text)
- `docs/superpowers/reviews/2026-11-13-increment4-plan-amendment-completion.md`
- `docs/superpowers/reviews/2026-11-13-increment4-implementation-plan-review.md` (§4)
- `docs/superpowers/specs/2026-11-13-increment4-evidence-backed-curated-sources-design.md` (T11/T23, §3)
- `docs/superpowers/specs/2026-11-13-increment4-design-errata-summary.md`
- `web/src/db/setup.ts` (current destructive delete)
- Formal constraints D-011 / D-014 / D-024 as cited in plan Global Constraints

### Created

- `docs/superpowers/reviews/2026-11-13-increment4-final-plan-delta-review.md` (this file)

### Not modified

Implementation Plan · Design Spec · Errata · application code · schema · migrations · tests · fixtures · decision log · project status

### Verdict (repeat)

**APPROVE — Ready for Implementation Authorization**

**The amended Increment 4 Implementation Plan is technically ready for owner authorization. No implementation authorization has been granted by this review.**
