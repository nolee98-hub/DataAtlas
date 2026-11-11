# KnowTheShape — Universal Data Marketplace (concept project)

**Status:** discovery proposal + interactive prototype. Not a production service.

KnowTheShape is a working name for an API and data-source discovery marketplace, initially prioritising Asia and Southeast Asia while retaining a cross-industry ambition. The first prototype tests the discovery experience, not live API connectivity.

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
- `docs/research/online-tool-directory-asia-2026-11-08.md` — public tool feedback and Asia/SEA directory observations (not interviews).
- `docs/product/product-analytics.md` — analytics deferred; no tracking script.
- `docs/product/mvp-scope.md` — proposed Verified Catalog v0 milestone.
- `docs/product/validation-plan.md` — customer experiments and success/failure criteria.
- `docs/experiments/experiment-1-kit.md` — script and blank record sheet. Not yet run.
- `docs/research/owner-context-2026-11-07.md` — what was taken from the 2026-11-07 owner note.
- `docs/product/decision-log.md` — owner choices and decisions still open.
- `docs/research/source-register.md` — dated source register.

## Engineering

- `docs/engineering/assessment-and-plan.md` — accepted assessment. Architecture is provisional. Phase 1 is **not** approved until Experiment 1 is reviewed (D-014).
- `docs/engineering/discovery-bridge-v0.md` — background app plan (plain-language discovery). Not a build approval.

## Current status

Living snapshot: [`docs/product/project-status.md`](docs/product/project-status.md).

- Current stage: **evidence-led product research** (D-024).  
- Track 01 (HK coverage sample) and Track 02 (paper architecture) are complete.  
- Experiment 1: **0/10 deferred** (retained for later post-usable-product validation; bars unchanged).  
- Phase 1 scaffold: **not approved** (D-014).

## Next step

Continue evidence-led research (H01/H02 reassessment, alternatives, BYOK feasibility). Do **not** treat recruiting 10 participants as the default next action. Preserve Experiment 1 materials for later. Do not scaffold Next.js or PostgreSQL until D-014 conditions and separate owner approval are met.
