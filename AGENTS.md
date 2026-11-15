# Agent instructions — KnowTheShape

## Product context

Read by scope. Do not load the full research corpus before ordinary approved UI work.

**Always for product-behaviour or scope questions:**
- `docs/product/decision-log.md` — owner decisions versus recommendations still awaiting acceptance.
- `docs/product/phase1-approval-2026-11-12.md` — Phase 1 approval boundaries (amended D-014).

**When the task needs living status or MVP framing:**
- `docs/product/project-status.md` — living status snapshot.
- `docs/product/mvp-scope.md`, `docs/product/product-proposal.md` — scope and hypotheses (`proposal.md` is a pointer).

**When the task touches users, segments, competitors, or validation claims:**
- `docs/product/target-users.md`, `market-segments.md`, `competitor-analysis.md`
- `docs/product/validation-plan.md` — Experiment 1 bars; deferred timing (D-024)
- `docs/product/validation-strategy-update-2026-11-12.md` — change record for Experiment 1 timing
- `docs/experiments/experiment-1-kit.md` — preserved for later; 0/10 deferred

**When the task touches sources, evidence, or desk research:**
- `docs/research/source-register.md`
- `docs/research/desk-research/README.md` — Desk Research First (D-019) and evidence-led research under D-024
- `docs/research/owner-context-2026-11-07.md` — only when that context is relevant

Current stage: **Phase 1 MVP engineering** (amended D-014, 2026-11-12). Approval record: `docs/product/phase1-approval-2026-11-12.md`. MVP direction: **B Access-first Evaluation** (primary), **thin C Connection Guidance**, **A General Directory** (secondary). Build surface: local `web/` Next.js app (D-013 stack). Keep `prototype/index.html` as reference. **D-028 (2026-11-14):** Staging C is deferred until the owner starts formal publication. Do not provision Vercel, Neon, Railway, or Render. Experiment 1 remains **0/10 deferred** (D-024) — do not recruit unless the owner resumes it; do not treat engineering as demand proof. Experiment 1 is **not** a prerequisite for approved Phase 1 frontend work. H01/H02 stay at existing evidence status. Living status: `docs/product/project-status.md`. Out of current approval: accounts, payments, MCP runtime, proxy, invented verification, cloud deploy, source ingest/restore/publish without owner authorization. Hong Kong remains the initial exploration market (D-022). R-009 remains a recommendation only.

**Repository identity.** This folder is the KnowTheShape product repository. Git toplevel: `universal-data-marketplace`. Remote: `https://github.com/nolee98-hub/DataAtlas.git`. Authoritative product state is the decision log, Phase 1 approval record, and `docs/product/project-status.md` — not a frozen commit hash in this file. Inspect `git status` and `origin/main` when branch or sync state matters. Do not treat uncommitted local catalog publishes or branch experiments as proof that a source is live for strangers.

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

- Autonomous operator: `.cursor/rules/knowtheshape-autonomous-agent.mdc` (always apply). Default research/ops loop: Understand → Diagnose → Decide → Plan → Execute → Verify → Record → Report. For ordinary approved Phase 1 UI in `web/`: **Understand → Design → Implement → Test → Verify → Report**. Level 3 owner approval remains required for decision changes, Experiment 1 bar changes, deploy/cloud, migrations/destructive ops, source probe/ingest/publish, credentials/security boundary changes, and capabilities outside Phase 1 (accounts, MCP, payments, proxy).
- When the user requests a new feature or implementation, read `.agents/skills/build-vs-buy/SKILL.md` and follow it. For ordinary approved UI, assess briefly then implement — do not route to `validation-first`.
- Phase 1 is **approved** (amended D-014). Implement in `web/` within BYOK / no-proxy / sample-label constraints. Discovery Bridge behaviour carries into the app; `prototype/index.html` stays as reference.
- Frontend (D-017, `.cursor/rules/frontend-skills.mdc`): before creating or changing any user-facing screen, read and follow `.agents/skills/frontend-design/SKILL.md` and `.agents/skills/frontend-ui-engineering/SKILL.md` at a depth proportionate to the change. D-011 still wins on truth labels.
- Do not add authentication, payment, API proxying, MCP runtime, live crawling, cloud deploy, or unauthorized source publication until separately approved.
- Visible changes must include the relevant tests and updated documentation.
- Implementation progress is **not** proof of H01/H02 or willingness to pay.
- Do not commit, push, merge or deploy unless the owner explicitly authorizes that action.
