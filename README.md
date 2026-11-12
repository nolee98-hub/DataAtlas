# KnowTheShape — Universal Data Marketplace

**Status:** Phase 1 MVP engineering approved (amended D-014, 2026-11-12). Experiment 1 remains deferred at **0/10** and is not demand proof.

KnowTheShape helps builders discover Asia / Southeast Asia data sources, **evaluate whether they are usable** (Access Evaluation), and connect **BYOK** to the original publisher. No proxy. No credential custody.

## Run the Phase 1 app

```bash
cd web
npm install
npm run db:setup
npm run dev
```

Open http://localhost:3000. Catalog records are **sample-labelled** rows loaded from the database (PGlite locally).

```bash
npm test
npm run test:e2e
```

Details: [`web/README.md`](web/README.md).

## Static prototype (reference)

`prototype/index.html` remains the earlier validation stimulus. Prefer the `web/` app for ongoing MVP work.

## Product records

- [`docs/product/phase1-approval-2026-11-12.md`](docs/product/phase1-approval-2026-11-12.md) — Phase 1 owner approval  
- [`docs/product/decision-log.md`](docs/product/decision-log.md) — owner decisions  
- [`docs/product/project-status.md`](docs/product/project-status.md) — living status  
- [`docs/engineering/assessment-and-plan.md`](docs/engineering/assessment-and-plan.md) — engineering roadmap  
- [`docs/product/validation-plan.md`](docs/product/validation-plan.md) — Experiment 1 bars (unchanged, deferred)

## Constraints

- BYOK; no key custody; no API proxy/resale  
- No accounts, payments, or MCP unless separately approved  
- Do not invent verification results  
- Do not auto-recruit for Experiment 1  
