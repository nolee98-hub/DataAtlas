# Agent instructions — KnowTheShape

## Product context

Read these files before changing product behaviour:
- `docs/product/product-proposal.md` — the current product proposal and hypotheses (`proposal.md` is a pointer).
- `docs/product/decision-log.md` — owner decisions versus recommendations still awaiting acceptance.
- `docs/product/target-users.md`, `market-segments.md`, `mvp-scope.md`, `competitor-analysis.md` — focused product records.
- `docs/research/source-register.md` — evidence links and limitations.
- `docs/research/desk-research/README.md` — Desk Research First (D-019) and evidence-led research under D-024.
- `docs/product/validation-plan.md` — how the product thesis will be tested; Experiment 1 deferred timing (D-024).
- `docs/product/validation-strategy-update-2026-11-12.md` — change record for Experiment 1 timing.
- `docs/experiments/experiment-1-kit.md` — interview script and blank score sheet. Preserved for later; 0/10 deferred.
- `docs/research/owner-context-2026-11-07.md` — owner context note and what was filed from it.

Current stage: **Phase 1 MVP engineering** (amended D-014, 2026-11-12). Approval record: `docs/product/phase1-approval-2026-11-12.md`. MVP direction: **B Access-first Evaluation** (primary), **thin C Connection Guidance**, **A General Directory** (secondary). Build surface: local `web/` Next.js app (D-013 stack). Keep `prototype/index.html` as reference. **D-028 (2026-11-14):** Staging C is deferred until the owner starts formal publication. Do not provision Vercel, Neon, Railway, or Render. Experiment 1 remains **0/10 deferred** (D-024) — do not recruit unless the owner resumes it; do not treat engineering as demand proof. H01/H02 stay at existing evidence status. Living status: `docs/product/project-status.md`. Out of current approval: accounts, payments, MCP runtime, proxy, invented verification. Hong Kong remains the initial exploration market (D-022). R-009 remains a recommendation only.

**Repository identity (2026-11-15, `/start-here`).** This folder is the KnowTheShape product repository. Git toplevel: `universal-data-marketplace`. Remote: `https://github.com/nolee98-hub/DataAtlas.git`. Local and `origin/main` are both at `643799c` (architecture transfer assessment as research only). Fetch found nothing newer on `origin/main`. Uncommitted local work includes the source-collection rule, HK single-source publish brief, and 2026-11-15 research reviews. Local PGlite has **HK-MTR-NEXTTRAIN** published; that publish is not in git.

## Product shape (2026-11-14)

Read this before any `app-lifecycle` stage. The lifecycle defaults assume organizations, Clerk, and billing. Those defaults are reopened here.

- **Workspace model:** none. There is no member workspace and no identity provider. D-014 keeps accounts out of this approval. The organization default does not apply.
- **Billing:** none (D-010). No pricing page, no plan limits, no payment provider.
- **Anonymous public:** the catalog is public. Visitors do not get accounts or anonymous-user tokens. There is no member home. Discover stays at `/`.
- **Embedded agents:** no. MCP runtime is not approved (D-015, D-014).
- **Publish:** deferred (D-028) until the owner starts formal publication. No hosted app until then.

Skipped because of this shape: identity-provider setup, sign-in, workspace isolation, authenticated browser proof, a second role, plan limits, and production billing keys. Legal pages are still required before the first stranger is asked for anything, and that waits with publication.

## Product guardrails

1. Do not silently convert a recommendation into an owner decision.
2. Do not claim that a source is live, verified, official, licensed, available, or commercial-use-safe unless the exact source and evidence support that claim.
3. Clearly mark all prototype/sample records, metrics, endpoints, prices, access requirements and health labels as illustrative.
4. Do not crawl authenticated sites, bypass access controls/CAPTCHAs, or resell/proxy upstream API access without explicit authorization and rights.
5. Prefer BYOK (the user uses their own authorized credentials) for the first product iteration.
6. Keep MCP discovery progressive: search first, load detailed schema only after a source is selected.
7. The north-star candidate is Weekly Successful API Connections, not raw catalog size or registrations.
8. Keep the product cross-industry by design. Confirmed initial users are developers, AI agent builders and small SaaS teams (D-007). A narrower first-acquisition beachhead remains a recommendation (R-004), not an accepted decision.
9. Keep catalog fields structured for a later agent (D-015). Do not build MCP or another runtime until that phase is explicitly approved.

## Workflow

- Autonomous operator: `.cursor/rules/knowtheshape-autonomous-agent.mdc` (always apply). Understand → Diagnose → Decide → Plan → Execute → Verify → Record → Report. Level 3 owner approval still required for decision changes, Experiment 1 bar changes, and capabilities outside the Phase 1 approval (accounts, MCP, payments, proxy).
- When the user requests a new feature or implementation, read `.agents/skills/build-vs-buy/SKILL.md` and follow it before writing code.
- Phase 1 is **approved** (amended D-014). Implement in `web/` within BYOK / no-proxy / sample-label constraints. Discovery Bridge behaviour carries into the app; `prototype/index.html` stays as reference.
- Frontend (D-017, `.cursor/rules/frontend-skills.mdc`): before creating or changing any user-facing screen, read and follow `.agents/skills/frontend-design/SKILL.md` and `.agents/skills/frontend-ui-engineering/SKILL.md`. D-011 still wins on truth labels.
- Do not add authentication, payment, API proxying, MCP runtime, or live crawling until separately approved.
- Visible changes must include the relevant tests and updated documentation.
- Implementation progress is **not** proof of H01/H02 or willingness to pay.
