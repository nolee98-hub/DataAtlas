# Increment 4 — Evidence-backed Curated Sources Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.  
> **Gate:** Do **not** start this plan until the owner explicitly approves **implementation**. Spec Errata + this plan (including 2026-11-13 amendments) are planning-complete; code is not authorized by this document.  
> **Amendments:** Incorporates [implementation-plan-review §4](../reviews/2026-11-13-increment4-implementation-plan-review.md) per owner authorization 2026-11-13. Summary: [plan-amendment-completion](../reviews/2026-11-13-increment4-plan-amendment-completion.md).

**Goal:** Ship trust derivation (SAMPLE/OBSERVED/VERIFIED/STALE), an integrity-safe `verification_checks` ledger linked to `evaluation_runs`, retire `record_kind`-as-trust, and support a first public HK curated slice of VERIFIED-only sources — without inventing verification or probing publishers from KnowTheShape servers.

**Architecture:** Extend existing Drizzle/`verification_checks` + `evaluation_runs`. Derive trust in a pure module. Enforce same-source evidence with a **required** composite FK on PGlite and PostgreSQL, plus an insert validator. UI badges read derivation + check snapshots. Sample fixtures remain `record_kind=sample`. `db:setup` never destroys curated evidence.

**Tech Stack:** Next.js App Router · TypeScript · Zod · Drizzle · PGlite/Postgres · Vitest · Playwright (existing `web/` Phase 1 stack).

## Global Constraints

- BYOK; no credential custody; no proxy; no server-side upstream publisher probes.
- No accounts, MCP, payments.
- D-011: no VERIFIED without qualifying evidence; sample fixtures never display as verified curated sources.
- D-014 / phase1-approval: stay inside Phase 1 MVP scope.
- D-024: Experiment 1 remains 0/10 deferred; engineering ≠ H01/H02 proof.
- Trust status independent of `ae-1.0.0` evaluation status.
- First public curated slice: derived **VERIFIED** only; HT-13 not public; no key-gated sources.
- TTL: realtime 30d / periodic 90d from `checked_at` UTC; run reuse only if `evaluated_at >= checked_at - ttl/2`.
- New curated sources: `published = false` until explicit publication after the evidence checklist.
- Spec: `docs/superpowers/specs/2026-11-13-increment4-evidence-backed-curated-sources-design.md`.

---

## Objectives and non-goals

### Objectives

1. Deterministic `deriveTrustStatus` + unit tests including T11, T18, T19, tie-break, docs/terms drift, T20.  
2. Schema migration + composite FK on **both** engines; post-migration validation; no VERIFIED created by migration.  
3. Verification insert repository that fails closed; single write path.  
4. Replace `canDisplayAsVerified` / `publicLabel` trust-via-`recordKind`; Zod + migration + repos ship together.  
5. UI: trust badges, verification snapshots, curated vs sample copy.  
6. Safe `db:setup` that preserves curated evidence; local curation helper.  
7. Ops: up to five public VERIFIED HK sources via per-source checklist; HT-13 not public.

### Non-goals

Admin console · automated re-probe · OpenAPI import · accounts · MCP · payments · proxy · decision-log amendments · publishing OBSERVED · key-gated sources · claiming demand · inventing VERIFIED from research notes.

---

## Affected repository map (inspected)

| Path | Role in Increment 4 |
|---|---|
| `web/src/db/schema.ts` | Extend `sources`, `verification_checks`; unique `(id, source_id)` on runs |
| `web/drizzle/0000_modern_red_wolf.sql` | Historical; **do not rewrite** |
| `web/drizzle/0001_evaluation_runs.sql` | Prior migration |
| **Create** `web/drizzle/0002_increment4_verification_ledger.sql` | Columns + unique index + composite FK + CHECKs + curated `published` default behaviour |
| `web/src/db/migrate-sql.ts` | Applies `0002` via `_kts_migrations` |
| `web/src/db/mappers.ts` | New source fields; `sample \| curated` only |
| `web/src/db/setup.ts` | **Amend:** sample-scoped reset only; never wipe curated evidence (today deletes all `evaluation_runs`) |
| `web/src/db/seed.ts` | Re-exports setup |
| `web/src/db/client.ts` | PGlite vs Postgres |
| `web/src/lib/types.ts` | Narrow `RecordKind`; add `TrustStatus` |
| `web/src/lib/verification.ts` | Retire trust-via-`verified` |
| `web/src/lib/catalog.ts` / `catalog-service.ts` / `catalog-repository.ts` | Labels, filters, public list = samples + VERIFIED curated |
| `web/src/lib/evaluation-repository.ts` | `recordKind: sample \| curated` |
| **Create** `web/src/lib/trust/derive.ts` + `derive.test.ts` | Derivation + TTL + drift |
| **Create** `web/src/lib/verification-repository.ts` + tests | Sole insert path for checks |
| **Create** `web/src/db/setup-curated-preserve.test.ts` (or under `lib/`) | Repeated setup preserves curated evidence |
| `web/src/data/sample-sources.ts` / `sample-evaluation-observations.ts` | Sample only |
| UI: `SourceCard.tsx`, `EvaluationPanel.tsx`, `sources/[id]/page.tsx`, `page.tsx` | Badges + copy |
| **Create** `web/src/components/VerificationPanel.tsx` | Snapshots + history |
| `web/e2e/discovery.spec.ts` + optional curated e2e | Regression + T23 |
| `web/README.md` | Ops + trust vs evaluation |
| **Create** `web/scripts/record-local-verification.ts` (or `src/db/curation-insert.ts`) | Required before Task 7 |
| **Create** `docs/curation/hk/*.md` | Per-source checklists |

---

## Release coupling (Zod + migration together)

**Rule:** Database migration `0002`, Drizzle `schema.ts`, Zod `RecordKindSchema` / trust types, mappers, and repository validators ship in **one implementable unit** (Tasks 1–3 completed and merged before any deploy that serves traffic). Do not leave the app where Zod rejects `verified` while the DB still stores it, or where the DB has new CHECKs while inserts bypass validation.

**Safe sequence:**

1. Add migration + schema (Task 2) and run migrate on the target DB.  
2. Immediately land narrowed Zod + mappers + derivation (Task 1) and verification repository (Task 3) in the same change set / release.  
3. Regression: `RecordKindSchema.parse` rejects `verified`/`unverified`; migrated rows are only `sample`|`curated`; sample seeds still parse; catalog tests green.

**Intermediate state forbidden:** App expecting `sample|curated` against unmigrated `verified` strings, or old `canDisplayAsVerified` against new curated rows without derivation.

---

## Per-source Evidence Checklist (mandatory before public VERIFIED)

Applies to each of: **MTR** (`HK-MTR-NEXTTRAIN`), **Citybus** (`HK-CTB-COMPANY`), **C&SD** (`HK-CSD-115-01011`), **TD CSV** (`HK-TD-TRAFFIC-CSV`), **Hospital Authority** (`HK-HA-AE-ATTND`).

A source must not become publicly VERIFIED merely because it appears in this candidate list or has Track 01 / AE desk notes.

| Step | Requirement | Evidence artifact |
|---:|---|---|
| 1 | Candidate identified | Checklist row in `docs/curation/hk/<id>.md` |
| 2 | Official publisher identity confirmed | `publisher_authority_url` set |
| 3 | Official documentation URL recorded | `docs_url` set |
| 4 | Licence / Terms reviewed | `licence_url`, `terms_reviewed_at` |
| 5 | Restrictions and unresolved questions recorded | `licence_notes` (may state ambiguity) |
| 6 | Actual non-sample BYOK evaluation observation completed | Local operator GET/client; **not** server probe; **not** fabricated from research markdown |
| 7 | Same-source evaluation evidence linked | Curated `evaluation_runs` row; `record_kind=curated` |
| 8 | Bar B evidence requirements satisfied | Booleans + snapshots on complete check |
| 9 | Freshness and `fresh_until` valid | `freshness_class` + `fresh_until > checked_at`; run reuse within ttl/2 |
| 10 | Verification check completed | `verification_checks.result=complete`; composite FK holds |
| 11 | Explicit publication approval completed | Operator sets `published=true` only after `deriveTrustStatus === VERIFIED` |

HT-13 remains Batch 2 / internal (`published=false`). HKO optional sixth under the same checklist.

---

### Task 1: Trust types, TTL helpers, and `deriveTrustStatus`

**Files:**
- Create: `web/src/lib/trust/derive.ts`
- Create: `web/src/lib/trust/derive.test.ts`
- Modify: `web/src/lib/types.ts`

**Interfaces:**
- Produces: `TrustStatus`, `FreshnessClass`, `ttlMs`, `freshUntil`, `isValidEvaluationRow`, `deriveTrustStatus`, `selectRepresentativeCheck`, `snapshotsMatchLiveSource`
- Consumes: evaluation run / check row shapes

**Amendments covered:** F (T11, tie-break, docs/terms drift)

- [ ] **Step 1: Write failing tests** covering at least:

| ID | Trace | Level | Setup | Expect |
|---|---|---|---|---|
| T8 | Design §8 | Unit | Valid complete, `now <= fresh_until` | `VERIFIED` |
| T9 | Design §8 | Unit | Complete only with `now > fresh_until` | `STALE` |
| T11 | Design §8 / review B | Unit | Complete fresh check + linked run `overall_status=FAIL` | Trust `VERIFIED` **and** evaluation remains `FAIL` (independence) |
| T12 | Design §8 | Unit | `record_kind=sample` | Always `SAMPLE` |
| T18 | Design §8 / review B | Unit | Older fresh complete + newer `incomplete` | `VERIFIED` |
| T19 | Design §8 / review B | Unit | Older fresh complete + newer expired complete | `VERIFIED` |
| Tie-break | Design §3 order key / review B | Unit | Two fresh completes; later `checked_at` wins; if equal, later `created_at`; if equal, larger `id` | Representative = that row |
| Docs/Terms drift | Review §4 / owner F | Unit | Fresh complete snapshots; then live `docs_url` or `licence_url` changed to differ from snapshots | Must **not** return `VERIFIED` (return `STALE` if any complete exists, else `OBSERVED`) |
| T20 helper | Design §8 | Unit | `evaluated_at < checked_at - ttl/2` | `runReusableForCheck` false |

- [ ] **Step 2: Run** `cd web && npx vitest run src/lib/trust/derive.test.ts` — expect FAIL.

- [ ] **Step 3: Implement** derivation per design §3–§4 **plus** docs/terms drift rule above (live URL fields vs representative snapshots).

- [ ] **Step 4: Update** `types.ts` to `sample | curated` and `TrustStatus` enum including `UNPUBLISHED`.

- [ ] **Step 5: Tests PASS.**

**Acceptance:** All rows in the Task 1 table green; no `"verified"` in Zod enum.

---

### Task 2: Schema migration — columns + required composite FK + post-migration validation

**Files:**
- Modify: `web/src/db/schema.ts`
- Create: `web/drizzle/0002_increment4_verification_ledger.sql`
- Modify: `web/src/db/mappers.ts`
- Create: `web/src/db/post-migration-validate.ts` (or equivalent called from migrate/setup)
- Create: `web/src/db/post-migration-validate.test.ts`

**Amendments covered:** B, C, D (schema half), E (DB default for curated inserts)

**Composite relationship (required on PGlite and PostgreSQL):**

```text
UNIQUE (evaluation_runs.id, evaluation_runs.source_id)
FOREIGN KEY verification_checks (evaluation_run_id, source_id)
  REFERENCES evaluation_runs (id, source_id)
```

Soft application-only fallback is **forbidden**. If either engine cannot create or enforce the FK, **stop and report**; do not weaken integrity.

- [ ] **Step 1: Extend schema** — source publisher/licence fields; verification_checks Bar B columns; `evaluation_run_id`; `freshness_class`; `fresh_until`. For curated inserts, application + repository default `published=false`. Prefer DB default `published=false` for new curated rows via insert path (existing sample rows stay `published=true`).

- [ ] **Step 2: Write `0002` SQL** that:
  1. Adds nullable source columns.  
  2. Adds verification_checks columns.  
  3. `UPDATE sources SET record_kind = 'curated' WHERE record_kind IN ('unverified','verified');` — **does not** create VERIFIED trust.  
  4. `UPDATE evaluation_runs SET record_kind = 'curated' WHERE record_kind = 'unverified';`  
  5. `CREATE UNIQUE INDEX evaluation_runs_id_source_id_uidx ON evaluation_runs (id, source_id);`  
  6. `ALTER TABLE verification_checks ADD CONSTRAINT verification_checks_run_source_fk FOREIGN KEY (evaluation_run_id, source_id) REFERENCES evaluation_runs (id, source_id);`  
  7. CHECK: complete ⇒ non-null `evaluation_run_id`, `fresh_until`, `freshness_class`, and `fresh_until > checked_at`.

- [ ] **Step 3: Verify FK on both engines** — scripted probe (same as 2026-11-13 review): create OK; cross-source insert rejected; same-source insert OK. Run against PGlite and against Postgres when `DATABASE_URL` is available. Failure ⇒ stop.

- [ ] **Step 4: Post-migration validation (must pass before any public VERIFIED display):**
  - No complete check references a sample run.  
  - No complete check has cross-source run (FK already; assert in SQL).  
  - No sample source has `result=complete` checks that would display Verified.  
  - Zero rows improperly treated as public VERIFIED (no complete checks yet, or curated+complete still `published=false`).  
  - Required fields present on any complete checks if present.  
  - Migration creates **zero** new VERIFIED public listings.  
  - Fail the migrate/setup command if validation fails.

- [ ] **Step 5: Apply** migrate on existing `.data/pglite` (not only fresh dirs) and on Postgres when used.

**Acceptance:** FK enforced both engines; validation script green; sample ids unchanged `sample`; no public VERIFIED after migrate alone.

**Rollback:** Local: recreate PGlite data dir + sample setup. Postgres: forward-fix preferred; reverse only if unused. Curated evidence packs (JSON + checklists) are recovery source of truth.

---

### Task 3: Verification repository (validate + append-only)

**Files:**
- Create: `web/src/lib/verification-repository.ts`
- Create: `web/src/lib/verification-repository.test.ts`
- Modify: `web/src/lib/evaluation-repository.ts` → `"sample" | "curated"`

**Amendments covered:** B (app reject sample runs), E (published false on create)

**Sole write path:** All complete/incomplete check inserts go through this repository. No raw SQL inserts of complete checks in setup or scripts except via this API.

- [ ] **Step 1: Failing tests**

| ID | Trace | Level | Setup | Expect |
|---|---|---|---|---|
| T5/T13 | Design §8 | Integration | Complete without `evaluation_run_id` / `fresh_until` | Reject (DB and/or app) |
| T6/T22 | Design §8 | Integration | Cross-source `evaluation_run_id` | Rejected (FK) |
| T7 | Design §8 | Integration | Sample run linked | Rejected (app) |
| T10 | Design §8 | Integration | Two complete inserts | History length 2; append-only |
| T20 | Design §8 | Integration | Run older than ttl/2 | Rejected |
| E-pub | Owner E | Integration | Create curated source via helper/repo | `published === false` |

- [ ] **Step 2: Implement** load source+run → app validations (spec §2) → compute `fresh_until` → insert. Never UPDATE integrity fields.

- [ ] **Step 3: evaluation-repository** accepts `curated`.

- [ ] **Step 4: Vitest green.**

**Acceptance:** Cross-source and sample-run paths fail closed; curated create never auto-publishes.

---

### Task 4: Retire legacy trust-via-`recordKind` (coupled with Tasks 1–3)

**Files:**
- Modify: `web/src/lib/verification.ts`, `catalog.ts`, `catalog.test.ts`, `catalog-service.ts`, `catalog-repository.ts` (+ tests)

**Amendments covered:** D (consumers), E (public filter), F (T23 list behaviour)

- [ ] **Step 1: Rewrite** `catalog.test.ts` — never use `recordKind: "verified"`.

- [ ] **Step 2: Delete** `canDisplayAsVerified` trust-via-`recordKind`; badges use `deriveTrustStatus`.

- [ ] **Step 3: `publicLabel`** from trust: Sample listing / Observed / Verified / Stale.

- [ ] **Step 4: `catalog-service`** batch-load runs+checks; public catalog = all `sample` **plus** curated where `published && trust===VERIFIED`. Exclude OBSERVED/UNPUBLISHED/HT-13.

- [ ] **Step 5: Regression** Zod+mapper+catalog against migrated DB in one `npm test` run (release coupling).

**Acceptance:** No `verified` enum path; T23 behaviour for list filter covered in unit or repository test (HT-13 id absent from public list even if row exists unpublished).

---

### Task 5: UI — badges, VerificationPanel, curated copy

**Files:**
- Create: `web/src/components/VerificationPanel.tsx`
- Modify: `SourceCard.tsx`, `EvaluationPanel.tsx`, `app/sources/[id]/page.tsx`, `app/page.tsx`
- Follow D-017 skills before UI edits

**Amendments covered:** F (snapshot display for drift), non-guarantee copy

- [ ] Show trust from props; sample keeps illustrative notice; curated has **no** sample-only banner (T21).  
- [ ] VerificationPanel renders **snapshots** from representative check; Expired when `now > fresh_until`.  
- [ ] Non-guarantee phrase when VERIFIED/STALE.  
- [ ] EvaluationPanel: curated wording not “sample evidence runs”.  
- [ ] Home copy: not “all sample” when curated VERIFIED exist.

**Acceptance:** Snapshot fields visible; T21 satisfied.

---

### Task 6: Safe `db:setup` + curation helper

**Files:**
- Modify: `web/src/db/setup.ts` (**blocking**)
- Create: `web/src/db/setup-curated-preserve.test.ts`
- Create: `web/scripts/record-local-verification.ts` (required)
- Create: `docs/curation/hk/README.md` + stubs for five ids
- Modify: `web/README.md`

**Amendments covered:** A (preserve curated evidence)

**Current bug to fix:** `setup.ts` runs `delete(schema.evaluationRuns)` which deletes **all** runs.

**Required behaviour:**

| Scenario | Behaviour |
|---|---|
| Fresh setup | Migrate; upsert sample sources; insert sample evaluation runs only; no curated VERIFIED |
| Repeated setup | Upsert sample sources; **delete only sample** evaluation runs (e.g. `WHERE record_kind = 'sample'` or source ids in `SAMPLE_SOURCES`); **never** delete curated runs; **never** delete `verification_checks` for curated sources; respect FK order (checks that reference sample runs must be none; if any sample-linked checks exist, delete those checks before sample runs) |
| Curated evidence | Preserved across repeated `npm run db:setup` |

- [ ] **Step 1: Rewrite setup** sample-scoped reset; do not truncate verification_checks wholesale.  
- [ ] **Step 2: Regression test** — insert curated source + curated run + complete check (`published=false`); run setup twice; assert curated rows still present and still unpublished.  
- [ ] **Step 3: Curation helper** — reads operator-supplied sanitized observation JSON; inserts via evaluation + verification repositories; refuses sample targets; leaves `published=false`.  
- [ ] **Step 4: README** ops steps (local curl → sanitize → helper). No server probe.

**Acceptance:** Repeated setup preserves curated evidence (test green); default setup still creates no public VERIFIED.

---

### Task 7: First curated slice (ops) — checklist gated

**Files:** `docs/curation/hk/*` filled; DB writes only via Task 6 helper

**Amendments covered:** G (per-source checklist)

- [ ] For each of the five, complete checklist steps 1–11 in order.  
- [ ] Stop short of five if evidence fails; do not weaken Bar B.  
- [ ] HT-13: do not publish.  
- [ ] No live probes from KnowTheShape servers; operator-local only.  
- [ ] Do not invent runs from research notes.

**Acceptance:** Each published source has checklist 1–11 checked; `deriveTrustStatus === VERIFIED`; `published=true` only after step 11.

---

### Task 8: E2E and regression

**Files:** `web/e2e/discovery.spec.ts`; optional `web/e2e/curated-trust.spec.ts`

**Amendments covered:** F (T23)

| ID | Trace | Level | Setup | Expect |
|---|---|---|---|---|
| Sample smoke | Existing e2e | E2E | Current sample journey | Still green |
| T23 | Design §8 / review | E2E or catalog integration | DB may contain unpublished HT-13 and/or OBSERVED curated | Public list has **no** OBSERVED curated cards and **no** HT-13; only sample + VERIFIED published |
| Curated happy (if fixture) | Design | E2E | Test-only curated VERIFIED with future `fresh_until` | Verified badge + non-guarantee; no sample-only banner |

- [ ] Run `npm test`, `npm run typecheck`, `npm run build`, `npm run test:e2e`.

**Acceptance:** T23 asserted; sample e2e green.

---

### Task 9: Status documentation (post-implementation only)

**Files:** `docs/product/project-status.md`, `docs/engineering/assessment-and-plan.md`, `web/README.md`

- [ ] Mark Increment 4 implemented only after Tasks 1–8.  
- [ ] Reaffirm Experiment 1 deferred; no demand claim.

---

## Test matrix (plan amendments F)

| ID | Origin | Task | Level |
|---|---|---|---|
| T8, T9, T11, T12, T18, T19, tie-break, docs/terms drift, T20 helper | Design §8 + review B + owner F | 1 | Unit |
| T5, T6, T7, T10, T13, T20 insert, T22, E-pub | Design §8 + owner E | 3 | Integration |
| T23 (list) | Design §8 | 4 and/or 8 | Unit/E2E |
| T21 | Design §8 | 5 | UI/E2E |
| Setup preserve | Owner A / review §4 | 6 | Integration |
| FK both engines | Owner B | 2 | Probe + integration |
| Post-migration validate | Owner C | 2 | Integration |

---

## Backward compatibility and regression risks

| Risk | Mitigation |
|---|---|
| Zod vs DB contract skew | Release coupling section; Tasks 1–3 one release |
| Setup wipes curated evidence | Task 6 rewrite + preserve test |
| Soft FK fallback | Forbidden; Task 2 stop-and-report |
| Silent VERIFIED from migration | Post-migration validation; no complete checks created |
| Accidental publish on create | `published=false` default + E-pub test |
| Docs drift shows false Verified | Derivation demotes; Unit test |
| `canDisplayAsVerified` leftover | Task 4 deletion |

## Acceptance criteria (implementation done)

1. Task 1 tests include T11, T18, T19, tie-break, docs/terms drift.  
2. Composite FK required and verified on PGlite and Postgres.  
3. Cross-source complete check cannot persist; sample runs cannot back complete checks.  
4. Repeated `db:setup` preserves curated evidence.  
5. Migration creates no public VERIFIED; post-migration validation green.  
6. New curated sources unpublished until checklist step 11.  
7. Public list = samples + published VERIFIED only; T23 holds.  
8. Verification UI shows snapshots; non-guarantee copy present.  
9. No credentials in DB; no server-side publisher probe.  
10. `npm test`, typecheck, build, e2e green; decision log untouched.

## Rollback / recovery

- UI/trust: revert commits; never force VERIFIED.  
- Migration: local PGlite recreate; curated JSON + checklists restore evidence.  
- Bad check: append rejected/incomplete; never UPDATE `fresh_until` to extend.  
- Wrong publish: `published=false`.

---

## Spec coverage checklist

| Spec / amendment area | Task |
|---|---|
| Composite FK both engines (B) | 2, 3 |
| Post-migration validation (C) | 2 |
| Zod+migration coupling (D) | 1–4 |
| published=false default (E) | 2, 3, 6, 7 |
| Setup preserve curated (A) | 6 |
| Derivation + drift + T11 (F) | 1 |
| T23 (F) | 4, 8 |
| Per-source checklist (G) | 7 + `docs/curation/hk` |
| UI snapshots | 5 |

---

## Next approval required

**Owner must explicitly approve Increment 4 implementation** (code, migrations, real curation writes) before any Task checkbox is executed.

**Implementation Plan Amendments Complete — Awaiting Owner Final Review** does **not** authorize implementation.
