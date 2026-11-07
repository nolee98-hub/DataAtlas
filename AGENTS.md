# Agent instructions — DataAtlas

## Product context

Read these files before changing product behaviour:
- `docs/product/product-proposal.md` — the current product proposal and hypotheses (`proposal.md` is a pointer).
- `docs/product/decision-log.md` — owner decisions versus recommendations still awaiting acceptance.
- `docs/product/target-users.md`, `market-segments.md`, `mvp-scope.md`, `competitor-analysis.md` — focused product records.
- `docs/research/source-register.md` — evidence links and limitations.
- `docs/product/validation-plan.md` — how the product thesis will be tested.
- `docs/experiments/experiment-1-kit.md` — interview script and blank score sheet. No results yet.
- `docs/research/owner-context-2026-11-07.md` — owner context note and what was filed from it.

Current stage: validation-style static prototype first (D-016). Product direction is confirmed (D-001–D-011). The engineering assessment is provisional (D-012–D-013). The Phase 1 stack is not approved (D-014). Technical verification of real APIs comes after the prototype has been used for observation.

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

- When the user requests a new feature or implementation, read `.agents/skills/build-vs-buy/SKILL.md` and follow it before writing code. If it names `validation-first`, read `.agents/skills/validation-first/SKILL.md` next.
- Discovery Bridge v0 (`.cursor/rules/discovery-bridge-v0.mdc`, D-016): a validation-style static prototype comes before technical verification. Do not start the Phase 1 stack. Prototype edits stay inside plain-language input, 3–5 illustrative candidates, and local session notes.
- Frontend (D-017, `.cursor/rules/frontend-skills.mdc`): before creating or changing any user-facing screen, read and follow `.agents/skills/frontend-design/SKILL.md` and `.agents/skills/frontend-ui-engineering/SKILL.md`. D-011 and D-016 still win on truth and scope.
- Follow the phuryn/product-engineering workflow: proposal and clickable prototype first; owner review; plan only after the proposal is accepted; build and verify; independent review before deploy/release.
- When available in the coding agent, use the `product` skills for discovery and `app-stack` / `ai-shipping` skills for implementation and release.
- Do not start production infrastructure, authentication, payment, API proxying, or live crawling until the owner approves the scoped plan.
- Visible changes must include the relevant tests and updated documentation.
