# DataAtlas — Universal Data Marketplace (concept project)

**Status:** discovery proposal + interactive prototype. Not a production service.

DataAtlas is a working name for an API and data-source discovery marketplace, initially prioritising Asia and Southeast Asia while retaining a cross-industry ambition. The first prototype tests the discovery experience, not live API connectivity.

## Open the prototype

Open `prototype/index.html` in a modern browser. No build step or dependencies are required.

## What works in this prototype

- Search sample listings by name, category, country, tags, or description.
- Filter by region, category, access model, and sample verification state.
- Sort sample listings.
- Open a source profile and inspect access, coverage, freshness, format, and a simulated endpoint.
- Try a simulated source-submission flow.

## What does not work

- No API is actually called.
- No source has been verified by this prototype.
- No form data is uploaded or stored.
- There is no account system, payment, provider portal, backend, MCP server, or production database.
- All API records, statistics, health states, endpoint URLs, and access requirements shown in the UI are illustrative sample data. They are not claims about real providers.

## Product records

- `docs/product/product-proposal.md` — current proposal, evidence, alternatives, hypotheses, and recommendation.
- `docs/product/competitor-analysis.md` — competitors, substitutes, differentiation.
- `docs/product/target-users.md` — confirmed users vs beachhead recommendation.
- `docs/product/market-segments.md` — S1–S5 needs-based segments (unvalidated sizes).
- `docs/research/pain-points-docs-auth-2026-11-07.md` — docs/auth pain synthesis for Experiment 1.
- `docs/research/high-compatibility-solutions-2026-11-07.md` — standards to prefer over a custom schema.
- `docs/product/product-analytics.md` — analytics deferred; no tracking script.
- `docs/product/mvp-scope.md` — proposed Verified Catalog v0 milestone.
- `docs/product/validation-plan.md` — customer experiments and success/failure criteria.
- `docs/experiments/experiment-1-kit.md` — script and blank record sheet. Not yet run.
- `docs/research/owner-context-2026-11-07.md` — what was taken from the 2026-11-07 owner note.
- `docs/product/decision-log.md` — owner choices and decisions still open.
- `docs/research/source-register.md` — dated source register.

## Engineering

- `docs/engineering/assessment-and-plan.md` — accepted assessment. Architecture is provisional. Phase 1 is **not** approved until Experiment 1 is reviewed (D-014).

## Next step

Run Experiment 1 with the static prototype, using `docs/experiments/experiment-1-kit.md`. Do not scaffold Next.js or PostgreSQL until those results are reviewed and Phase 1 is explicitly approved.
