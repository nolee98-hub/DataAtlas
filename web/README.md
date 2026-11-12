# KnowTheShape web (Phase 1 + Increment 2)

Next.js App Router catalog for **Access-first Evaluation (B)** with thin **Connection Guidance (C)** and a secondary directory shortlist (**A**).

Authorized by amended D-014 — see `docs/product/phase1-approval-2026-11-12.md`.

## Run locally

```bash
cd web
npm install
npm run db:setup
npm run dev
```

Open http://localhost:3000

The UI reads **sample-labelled** rows from the database (PGlite under `.data/pglite` by default). It does not call live publisher APIs.

Optional Postgres (when Docker is available):

```bash
# from repo root
docker compose up -d
# in web/
cp ../.env.example .env.local
npm run db:migrate
npm run db:setup
```

## Tests

```bash
npm test          # Vitest unit + repository (PGlite in-memory)
npm run test:e2e  # installs Chromium into web/.playwright-browsers, then runs Playwright
npm run typecheck
npm run build
```

## Access Evaluation (Increment 3)

Statuses: `PASS` | `FAIL` | `PARTIAL` | `UNKNOWN` | `NOT_TESTED`  
Rule version: `ae-1.0.0`  
Evidence table: `evaluation_runs` (sanitized params only — never store API keys)

```bash
npm run db:setup   # seeds sample sources + illustrative evaluation runs
```

## Constraints

- BYOK, no credential custody, no proxy
- No accounts, payments, or MCP in this approval
- Sample / unverified labels required (D-011)
- Experiment 1 remains deferred at 0/10
- HTTP 200 is never treated as application success
