# Increment 4 — Implementation Plan Review

**Review date:** 2026-11-13  
**Kind:** Final technical review of the Implementation Plan. Review-only. Not implementation approval.  
**Plan:** [2026-11-13-increment4-evidence-backed-curated-sources.md](../plans/2026-11-13-increment4-evidence-backed-curated-sources.md)  
**Design baseline:** [2026-11-13-increment4-evidence-backed-curated-sources-design.md](../specs/2026-11-13-increment4-evidence-backed-curated-sources-design.md) (Errata applied)

---

## 1. Overall verdict

**Ready after minor plan amendments.**

The plan matches the revised design, maps to real `web/` modules, preserves D-011 / D-014 / D-024 boundaries, and sequences derivation → migration → repository → legacy removal → UI → ops correctly.

It is **not** safe to execute verbatim until a short set of **mandatory plan amendments** is applied (documented in §4). The most important is that current `web/src/db/setup.ts` **deletes all `evaluation_runs`** on every setup — that would destroy curated evidence after Task 7 unless Task 6 explicitly changes that behaviour.

**Owner should not authorize implementation until those mandatory amendments are written into the plan** (or the authorization message explicitly binds the implementer to §4 of this review as plan errata).

---

## 2. Mandatory review results (A–E)

### A. Migration safety and legacy compatibility

**Repository evidence**

| Fact | Evidence |
|---|---|
| Seeds are all `sample` | `web/src/data/sample-sources.ts` — no `verified`/`unverified` rows |
| Evaluation seed runs are `sample` | `setup.ts` inserts with `"sample"`; `sample-evaluation-observations.ts` |
| `record_kind` is unconstrained text in SQL | `drizzle/0000_*.sql`, `0001_*.sql` — default `'sample'` |
| Trust today is proxied by `recordKind === "verified"` | `web/src/lib/verification.ts`, `catalog.ts` `publicLabel` |
| `verification_checks` scaffold exists; no curated complete checks in app paths | schema + no repository writer yet |
| Migrations applied via filename list | `web/src/db/migrate-sql.ts` + `drizzle/0000`, `0001` |
| Dual backends | `web/src/db/client.ts` — Postgres if `DATABASE_URL`, else PGlite |

**How `record_kind = verified` migrates**

Plan Task 2: `UPDATE … SET record_kind = 'curated' WHERE record_kind IN ('unverified','verified')`.

**Silent VERIFIED promotion?**  
**No**, if trust is derived only from complete `verification_checks` + valid curated runs (spec §3). Mapping `verified` → `curated` alone yields at best `UNPUBLISHED` / `OBSERVED`, never `VERIFIED`, when no complete checks exist. Current seeds cannot promote.

**Sample fixtures**  
Remain `sample` if migration only rewrites `unverified`/`verified`. Plan correctly keeps default `db:setup` sample-oriented — **except** see destructive delete under D / §4.

**PGlite vs Postgres**  
Same SQL migration files are the right approach. Composite FK works on project PGlite 0.5.16 (probe below).

**Gaps in the plan**

1. No **post-migration validation** asserting: zero `verification_checks` with `result=complete` (or zero public curated VERIFIED) before Task 7 ops.  
2. No explicit **deploy order**: Zod-narrowed app (Task 1) must not ship against a DB that still has `verified`/`unverified` strings without Task 2 applied — local sample-only DBs are fine; any dirty DB is not.  
3. Rollback section prefers forward-fix; adequate for local PGlite recreate, thin for Postgres — acceptable if stated as “local recreate via fresh `.data` + `db:setup`; Postgres manual reverse only if unused.”  
4. **Critical:** `setup.ts` lines 44–46 `delete(schema.evaluationRuns)` wipes **all** runs — incompatible with curated retention after Task 7.

**Risk:** High (setup wipe); Medium (missing validation/deploy order).

**Recommendation:** Amend Task 2 and Task 6 per §4. Affected plan sections: Task 2 Steps 2–3, Task 6 Rules, Rollback, Acceptance criteria.

**Owner decision?** No for technical amendments.

---

### B. Trust derivation and verification integrity

| Case | Spec expect | Plan coverage | Planned test |
|---|---|---|---|
| Multiple complete checks | Latest still-fresh by tie-break | Task 1 derivation | T10 (Task 3 history); representative implied — **add explicit multi-fresh unit test** |
| Older fresh vs newer expired | VERIFIED | Task 1 | T19 named |
| Incomplete/rejected re-check | Does not demote | Task 1 | T18 named |
| Evaluation FAIL/PARTIAL/UNKNOWN | May still VERIFIED | Task 1 mentions FAIL+VERIFIED | Partial — **mandate T11 in Task 1** |
| Missing `fresh_until` | Not VERIFIED / reject complete | Task 2 CHECK + Task 3 | T13 — Task 3 (OK) |
| Docs/Terms field change without new check | Trust unchanged; UI uses snapshots | Spec clear; UI Task 5 | **Gap: no unit/UI test that mutating `sources.docs_url` does not change trust** |
| Contradictory evidence | Fresh completes win; eval separate | Task 1 | T19 + T11 |
| Tie-break | checked_at → created_at → id | Task 1 Step 3 | Implied — **add one explicit tie-break test** |
| Historical snapshots | VerificationPanel | Task 5 | T21; snapshot assertion should be explicit |
| STALE without DB writes | Derive with clock | Task 1 | T9 |

**Spec ↔ plan gaps:** Docs/terms drift test; explicit T11/T23 assignment; T1–T7 mostly Task 3 (OK) but Task 1 header says only T8/T9/T12/T18/T19/T20.

**Risk:** Medium.

**Recommendation:** Mandatory test-matrix amendment in Task 1 / Task 5 / Task 8 (§4). No derivation redesign.

---

### C. PGlite composite foreign-key feasibility

**Probe (2026-11-13, `@electric-sql/pglite@0.5.16` in `web/`):**

```text
COMPOSITE_FK_CREATE: OK
CROSS_SOURCE_INSERT: REJECTED_OK
SAME_SOURCE_INSERT: OK
```

**Assessment**

| Question | Answer |
|---|---|
| Can PGlite and Postgres enforce same-source FK? | **Yes** (PGlite probed; Postgres standard) |
| Is app-only fallback acceptable as primary? | **No** — plan’s soft “if unsupported, app fail-closed” weakens integrity |
| Fail closed? | Require migration **failure** if FK cannot be created; do not ship without it |
| All write paths? | Today only future `verification-repository` + possible raw SQL/setup — must be sole writer; setup must not insert complete checks bypassing validator |
| Divergent local vs Postgres? | Avoid by **requiring** the same SQL migration on both |

**Risk:** Low after amendment; Medium if soft fallback remains.

**Recommendation:** **Mandatory plan change:** composite FK is required on both backends; application validation is defense-in-depth, not a substitute. Re-run the FK probe as Task 2 acceptance. Affected: Task 2 Step 3, Backward-compatibility table row on composite FK.

---

### D. Curated source evidence and operational readiness

**Distinctions in the plan**

| Stage | Covered? |
|---|---|
| Research candidates (Track 01 / AE) | Yes — design §6; plan Task 7 list |
| Docs/terms reviewed | Task 7 step 1 |
| Actual BYOK observations | Task 7 step 2; Task 6 local helper |
| Eligible for VERIFIED | deriveTrustStatus after complete check |
| Approved for public display | `published=true` only after VERIFIED; OBSERVED excluded (Task 4 filter) |

**Does plan create VERIFIED from research/fixtures?**  
No — explicitly forbids default setup VERIFIED; historical notes ≠ checks. **However**, setup’s full `evaluationRuns` delete endangers real curated runs once they exist.

**`db:setup` sample-only**  
Intended yes; **implementation today is not curation-safe**. Task 6 must make this concrete: only upsert sample sources; delete/reseed **sample** evaluation runs only (e.g. by `record_kind='sample'` or known sample source ids); never truncate `verification_checks` complete curated rows.

**Operational evidence per public source (normative checklist the plan should spell out)**

Before `published=true` for each of MTR, Citybus, C&SD, TD CSV, HA:

1. Curated `sources` row (`record_kind=curated`) with publisher authority URL, docs URL, licence URL/notes, `terms_reviewed_at`.  
2. ≥1 curated `evaluation_runs` row from **operator-local** BYOK observation (sanitized); not copied from Track 01 markdown as a fake run.  
3. ≥1 `verification_checks` with `result=complete`, Bar B flags true, snapshots filled, `freshness_class`, `fresh_until`, composite FK valid, run reusable under ttl/2.  
4. `deriveTrustStatus === VERIFIED` at publish time.  
5. Source id not HT-13; not present as a `sample` fixture id collision.

**Risk:** High if setup wipe unamended; Low otherwise.

**Recommendation:** Mandatory Task 6/7 amendments (§4). No live probes performed in this review.

---

### E. Implementation sequencing and rollback

| Check | Assessment |
|---|---|
| Task dependencies | Sound: 1 → 2 → 3 → 4 → 5; 6 before 7; 8 after 5–7; 9 last |
| Schema before consumers | Mostly — Task 4/5 assume Task 2. State “do not deploy Task 1 Zod narrow without Task 2 migration in same release” |
| Legacy verified removal | Task 4 after migration — good |
| Derivation tested before UI | Task 1 before 5 — good |
| Migration failure usability | Fresh PGlite OK; existing `.data` needs in-place `0002` — plan should say run migrate on existing dir, not only “fresh” |
| Task acceptance criteria | Present at plan end; per-task criteria uneven — improve Task 2/6 |
| Rollback practical | Local recreate yes; document that curated JSON evidence packs are the recovery source of truth if DB reset |

**Risk:** Low–Medium.

**Recommendation:** Minor sequencing notes in §4; no task reorder required.

---

## 3. Additional findings

| ID | Finding | Risk | Notes |
|---|---|---|---|
| F1 | Scope | Low | Plan stays inside Increment 4; no accounts/MCP/payments/proxy/auto-probe |
| F2 | Abstractions modules | Low | `trust/derive.ts` + `verification-repository.ts` are justified |
| F3 | Catalog N+1 loads | Medium | Task 4 “load checks + runs per source” — prefer one batched query for list page |
| F4 | Non-guarantee copy | Low | Spec phrase present; ensure Task 5 uses it verbatim |
| F5 | D-011/D-014/D-024 | Low | Aligned; Task 9 must not claim H01/H02 |
| F6 | E2E curated path optional | Medium | “If curated fixture” may skip T23 — make a **test-only** curated fixture with fixed clock mandatory in Vitest; E2E can stay sample-primary plus one curated if seedable |
| F7 | `published` default `true` on sources | Medium | New curated inserts must default `published=false` until VERIFIED gate — **not stated in plan** |
| F8 | Credential handling | Low | Reuse redaction; helper must not log keys |
| F9 | Decision log | Low | Untouched — correct |
| F10 | Temp FK probe | n/a | Executed in review; script not left in repo |

---

## 4. Required plan amendments

### Mandatory (block implementation authorization until reflected in the plan or bound as plan errata)

1. **Task 6 / `setup.ts`:** Stop deleting all `evaluation_runs`. Reseed sample runs only; never wipe curated runs or `verification_checks` for curated sources. State this as an acceptance check.  
2. **Task 2:** Require composite FK on PGlite **and** Postgres; migration fails closed if FK cannot be created; remove “app-only substitute” as primary integrity. Cite re-probe as Task 2 acceptance.  
3. **Task 2:** Add post-migration validation queries: no public curated VERIFIED before Task 7; count complete checks; sample `record_kind` unchanged for known sample ids.  
4. **Release sequencing:** Ship Task 1 Zod narrow and Task 2 migration together; do not run narrowed mappers against unmigrated `verified`/`unverified` strings.  
5. **Curated insert default:** New curated sources `published=false` until VERIFIED gate (Task 3/6/7).  
6. **Tests:** Task 1 must include T11, T18, T19, explicit tie-break, and docs/terms drift (trust unchanged when source URLs change). Task 5 asserts snapshot fields rendered. Task 8 or unit suite asserts HT-13 not in public list (T23).  
7. **Task 7:** Paste the five-point operational evidence checklist from §2.D; forbid manufacturing runs from desk-research text.

### Optional improvements

- Batch-load checks/runs in `catalog-service` for discover.  
- Explicit multi-fresh-complete representative test.  
- Stronger Postgres rollback note.  
- Make Task 6 curation helper required (not optional) before Task 7.

---

## 5. Implementation gate

### Must be true before code starts

1. Owner applies or binds §4 **mandatory** plan amendments.  
2. Owner explicitly authorizes **Increment 4 implementation** (separate from plan authorship).  
3. Implementer re-confirms PGlite composite FK in Task 2 (already evidenced 2026-11-13; re-run after migration SQL is written).

### Unresolved owner decisions

| Item | Status |
|---|---|
| Authorize implementation after amendments? | **Pending owner** |
| Formalize Bar B in decision log? | Optional; not required to implement |
| TTL / HT-13 / OBSERVED / key-gated | Already decided in Errata |

### Implementation-time-only checks

- Exact SQL of `0002_*.sql` applies cleanly to existing local `.data/pglite`.  
- Real BYOK observations for each of the five succeed or are dropped (not faked).  
- Playwright wiring for a curated fixture if e2e DB seeding is used.

---

## 6. Owner recommendation

**Do not authorize implementation against the plan as currently written.**

**Do authorize implementation after** the mandatory amendments in §4 are applied to the plan (or cited verbatim as binding plan errata in the authorization message).

Once amended, the plan is **safe to execute**: small surface, correct integrity model, PGlite composite FK feasible, no silent trust promotion from migration alone, and curation gated behind real local evidence.

This review does **not** itself authorize implementation.

---

## 7. Review execution record

### Files inspected

- `docs/superpowers/plans/2026-11-13-increment4-evidence-backed-curated-sources.md`
- `docs/superpowers/specs/2026-11-13-increment4-evidence-backed-curated-sources-design.md`
- `docs/superpowers/specs/2026-11-13-increment4-design-errata-summary.md`
- `docs/superpowers/reviews/2026-11-13-increment4-design-review.md`
- `docs/product/project-status.md`
- `docs/product/decision-log.md` (D-011, D-014, D-024)
- `web/src/db/schema.ts`, `client.ts`, `setup.ts`, `seed.ts`, `migrate-sql.ts`, `mappers.ts`
- `web/drizzle/0000_modern_red_wolf.sql`, `0001_evaluation_runs.sql`
- `web/src/lib/types.ts`, `verification.ts`, `catalog.ts`, `catalog-service.ts`, `evaluation-repository.ts`
- `web/src/data/sample-sources.ts`, `sample-evaluation-observations.ts`
- `web/src/app/sources/[id]/page.tsx`, `SourceCard.tsx`, `EvaluationPanel.tsx`
- PGlite composite FK probe against `@electric-sql/pglite@0.5.16` (temporary script removed)

### Created

- `docs/superpowers/reviews/2026-11-13-increment4-implementation-plan-review.md` (this file)

### Not modified

- Application code, schema, migrations, tests, fixtures  
- Design specification, Errata summary, Implementation Plan  
- Decision log  
- Project status (still accurate: plan ready, implementation not approved)

### Overall verdict (repeat)

**Ready after minor plan amendments** — then owner may authorize implementation.
