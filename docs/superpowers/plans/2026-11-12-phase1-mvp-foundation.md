# Phase 1 MVP Foundation Implementation Plan

> **For agentic workers:** This plan is authorized by amended D-014 and [phase1-approval-2026-11-12.md](../../product/phase1-approval-2026-11-12.md). Do **not** add accounts, payments, MCP, proxy, or invented verification. Experiment 1 stays deferred.

**Goal:** Ship a runnable Next.js + PostgreSQL catalog foundation with Access Evaluation (B) + thin Connection Guidance (C) + directory shortlist (A), using clearly labelled sample seeds.

**Architecture:** `web/` Next.js App Router app; Drizzle schema; Compose Postgres; Vitest domain tests; Playwright smoke later.

**Tech stack:** Next.js, TypeScript, PostgreSQL, Drizzle, Zod, Vitest, Playwright (D-013).

## File map

| Path | Responsibility |
|---|---|
| `web/package.json` | App dependencies and scripts |
| `web/drizzle.config.ts` | Drizzle Kit config |
| `web/src/db/schema.ts` | Providers, sources, access evaluation, verification checks |
| `web/src/db/client.ts` | DB client |
| `web/src/db/seed.ts` | Sample seeds (labelled `sample`) from prototype |
| `web/src/lib/catalog.ts` | Search / filter / shortlist domain logic |
| `web/src/lib/catalog.test.ts` | Vitest |
| `web/src/app/page.tsx` | Discover / shortlist UI |
| `web/src/app/sources/[id]/page.tsx` | Source detail with Access Evaluation + guidance |
| `web/src/app/globals.css` | Tokens adapted from prototype |
| `docker-compose.yml` | Local Postgres |
| `.env.example` | `DATABASE_URL` only — no secrets |

## Tasks

### Task 1: Governance (done in same session)

Record Phase 1 approval; amend D-014; update status / assessment.

### Task 2: Scaffold `web/`

- Create Next.js TypeScript App Router project in `web/` (no Tailwind required; use prototype tokens).  
- Add drizzle-orm, drizzle-kit, postgres, zod, vitest.  
- Add root `docker-compose.yml` for Postgres 16.  
- `.env.example` with `DATABASE_URL=postgresql://knowtheshape:knowtheshape@localhost:5432/knowtheshape`.

### Task 3: Schema + seed

- Tables: `providers`, `sources` (incl. access evaluation columns + connection guidance), `verification_checks`.  
- `record_kind`: `sample` \| `unverified` \| `verified` — verified requires a check row (enforced in app logic).  
- Seed illustrative records ported from `prototype/index.html` (all `sample`).

### Task 4: Catalog domain + tests

- Tokenized search + filters; max 5 shortlist results for discovery view.  
- Vitest covers search hit, access filter, sample label preserved.

### Task 5: UI pages

- Discover page: search, filters, Access Evaluation strip on cards.  
- Detail page: Access Evaluation block + thin Connection Guidance + BYOK copy.  
- Every sample record shows Sample listing; never claim live/verified without checks.

### Task 6: Verify

- `npm test` / typecheck in `web/`.  
- App boots (`npm run dev`) when Postgres is up; document if Compose unavailable.  
- Update README / AGENTS / assessment checklist.

## Out of scope this plan

Accounts, MCP, OpenAPI import UI, payments, proxy, Experiment 1 recruitment, inventing real provider verification.
