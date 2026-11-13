# Increment 4 — Implementation Completion Report

**Date:** 2026-11-13  
**Baseline plan:** [2026-11-13-increment4-evidence-backed-curated-sources.md](../plans/2026-11-13-increment4-evidence-backed-curated-sources.md)  
**Status:** Implemented under owner authorization (this report). Experiment 1 remains **0/10 deferred**. Not H01/H02 proof.

---

## Tasks completed

| Task | Result |
|---|---|
| 1 Trust derivation | Done · `web/src/lib/trust/derive.ts` + tests (T8/T9/T11/T12/T18/T19/tie-break/drift/T20) |
| 2 Migration + composite FK | Done · `web/drizzle/0002_increment4_verification_ledger.sql` applied on PGlite |
| 3 Verification repository | Done · `web/src/lib/verification-repository.ts` |
| 4 Legacy trust-via-recordKind | Done · `publicLabel` + catalog filter |
| 5 UI | Done · VerificationPanel + curated/sample copy |
| 6 Safe setup | Done · sample-scoped delete; preserve test green |
| 7 Curation | Done · five HK sources VERIFIED + published |
| 8 Tests | Done · vitest, typecheck, build, e2e |
| 9 Docs sync | Done · design §3 drift rule; project-status; checklists |

---

## Files changed (primary)

- `web/src/lib/trust/derive.ts`, `derive.test.ts`
- `web/src/lib/types.ts`, `catalog.ts`, `catalog.test.ts`, `catalog-service.ts`, `verification.ts`
- `web/src/lib/verification-repository.ts`, `evaluation-repository.ts`
- `web/src/db/schema.ts`, `setup.ts`, `mappers.ts`, `post-migration-validate.ts`
- `web/src/db/setup-curated-preserve.test.ts`
- `web/drizzle/0002_increment4_verification_ledger.sql`
- `web/src/components/SourceCard.tsx`, `VerificationPanel.tsx`, `EvaluationPanel.tsx`
- `web/src/app/page.tsx`, `sources/[id]/page.tsx`
- `web/scripts/curate-hk-first-slice.ts`, `probe-composite-fk.mjs`, `list-sources.ts`
- `docs/curation/hk/*`
- Design spec §3 drift sync
- `docs/product/project-status.md`

---

## Migrations

- Created and applied: `0002_increment4_verification_ledger.sql` (PGlite via `npm run db:setup`).
- Includes unique `(evaluation_runs.id, source_id)`, composite FK, complete-row CHECK, source licence fields.
- Post-migration validation: `validatePostMigration` on setup.

---

## Test commands and results

| Command | Result |
|---|---|
| `npx vitest run` | **30+ tests passed** (derive, catalog, evaluation, preserve, repository) |
| `npm run typecheck` | **Pass** |
| `npm run build` | **Pass** (Next.js 16.4.6) |
| `npm run test:e2e` | **2 passed** (discovery.spec.ts) |
| `node scripts/probe-composite-fk.mjs` | PGlite **OK**; Postgres **SKIPPED** (no Docker / `DATABASE_URL`) |

---

## PGlite and PostgreSQL integrity

| Engine | Composite FK |
|---|---|
| PGlite 0.5.16 | **Enforced** (migration applied; probe rejects cross-source) |
| PostgreSQL | **Not executed in this environment** (Docker absent, no `DATABASE_URL`). Probe script ready: `node scripts/probe-composite-fk.mjs` with `DATABASE_URL`. |

**Known limitation:** Dual-engine acceptance is incomplete until Postgres probe is run. SQL is standard Postgres and matches the approved plan. Do not weaken FK.

---

## Evidence preservation

- `setup.ts` deletes only `record_kind = sample` evaluation runs (and sample-linked checks).
- After curation + `npm run db:setup`, curated five and 5 verification_checks remained (measured via `scripts/list-sources.ts`).
- `setup-curated-preserve.test.ts` **passed**.

---

## Trust and publication

- Trust derived independently of evaluation status (T11 covered).
- Public catalog: samples + `published && VERIFIED` only.
- New curated inserts default `published=false` until checklist step 11.
- Docs/terms snapshot drift demotes VERIFIED (design §3 synced).

---

## Per-source status (2026-11-13 local BYOK)

| Source | Trust | Published | Notes |
|---|---|---|---|
| HK-MTR-NEXTTRAIN | VERIFIED | yes | GET schedule line=AEL&sta=HOK · 200 JSON |
| HK-CTB-COMPANY | VERIFIED | yes | GET company/ctb · 200 JSON |
| HK-CSD-115-01011 | VERIFIED | yes | GET get.php · 200 JSON |
| HK-TD-TRAFFIC-CSV | VERIFIED | yes | GET CSV · 200 text/csv |
| HK-HA-AE-ATTND | VERIFIED | yes | GET ae-attnd-en.json · 200 JSON |
| HT-13 | — | no | Excluded from first public five |

No credentials stored. No server-side upstream probing from the Next app. Operator used local `Invoke-WebRequest` then curated script.

---

## Boundaries confirmation

- BYOK · no credential custody · no proxy · no accounts · no MCP · no payments · no automated probing · Experiment 1 **0/10 deferred** · no H01/H02 claim.

---

## Residual risks

1. Postgres composite FK probe still required when Docker/`DATABASE_URL` is available.  
2. Live publisher behaviour can change; freshness windows will STALE without re-verification.  
3. Default local DB path is PGlite under `web/.data/pglite`.

---

## Commits

Not created (owner workflow: commit only if required; no push).
