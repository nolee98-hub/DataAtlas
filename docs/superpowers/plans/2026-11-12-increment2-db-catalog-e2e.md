# Increment 2 — Database-backed Catalog + E2E Verification

> Authorized under amended D-014. No accounts, MCP, payments, proxy, or invented verification.

**Goal:** Catalog pages read from a real database of sample-labelled sources; Playwright proves search → Access Evaluation detail.

**Architecture:** Drizzle against PostgreSQL when `DATABASE_URL` is set; embedded **PGlite** file DB as the default local path so migrate/seed/E2E work without Docker. Same schema. Sample seeds only (`record_kind = sample`).

## File map

| Path | Role |
|---|---|
| `web/src/db/client.ts` | Shared Drizzle client (Postgres or PGlite) |
| `web/src/db/migrate-local.ts` | Apply SQL migrations |
| `web/src/db/seed.ts` | Upsert sample sources |
| `web/src/db/mappers.ts` | Row → `SourceRecord` |
| `web/src/lib/catalog-repository.ts` | `listCatalogSources` / `getCatalogSource` |
| `web/src/lib/catalog-repository.test.ts` | Unit tests (TDD) |
| `web/e2e/discovery.spec.ts` | Playwright smoke |
| `web/playwright.config.ts` | E2E config |

## Acceptance

1. After migrate + seed, discover/detail pages load sources from the DB.  
2. Sample labels remain visible; no “verified” without a check row.  
3. `npm test` passes.  
4. Playwright: search “Hong Kong transport arrivals” → open Arrival feed → see Access Evaluation + Connection Guidance.  
5. Docs/README updated for Increment 2.

## Out of scope

Accounts, live publisher GETs from the server, inventing real verified providers, MCP.
