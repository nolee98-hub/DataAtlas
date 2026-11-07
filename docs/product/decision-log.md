# Decision log — DataAtlas

This file records owner decisions separately from hypotheses. It is intentionally short.

| ID | Decision | Source / reason | Reopen when |
|---|---|---|---|
| D-001 | Core product is a Universal API / Data Marketplace (not primarily an industrial IoT gateway). | Owner selected A in the product direction choices on 2026-11-07. | Owner changes the core product thesis. |
| D-002 | Long-term customer scope is cross-industry / all customer types. | Owner selected D. | Evidence shows a sustained focus shift is needed. |
| D-003 | Initial growth objective is to build supply and user scale before meaningful monetisation. | Owner selected A. | Acquisition cost, supply economics or provider demand make free-first unsustainable. |
| D-004 | Asia / Southeast Asia is the initial regional focus, with a global expansion ambition. | Earlier conversation specified Asia / Southeast Asia-only scope; latest choice keeps universal product category but does not revoke regional beachhead. | Owner explicitly changes geography or evidence favours another region. |
| D-005 | Working name is DataAtlas, not a final brand. | Temporary prototype label only. | Before public launch / trademark and domain search. |
| D-006 | First product is an API and data discovery catalog, not a reseller, warehouse or API proxy. | Owner confirmed in the Product Engineering project rule (2026-11-07). | Owner changes the first-product thesis. |
| D-007 | Initial users are developers, AI agent builders and small SaaS teams. | Owner confirmed in the Product Engineering project rule (2026-11-07). Broader than the earlier beachhead recommendation, which focused first acquisition on independent developers and small AI product teams. | Evidence shows a narrower or different first buyer. |
| D-008 | First integration model is BYOK (users use their own authorized credentials). | Owner confirmed in the Product Engineering project rule (2026-11-07). | Owner explicitly approves a different access model. |
| D-009 | MCP is lightweight discovery with progressive retrieval (search first, load detail after selection). | Owner confirmed in the Product Engineering project rule (2026-11-07). | Catalog shape or agent-usage evidence requires a different MCP surface. |
| D-010 | First MVP excludes API resale, unified billing and payment processing. | Owner confirmed in the Product Engineering project rule (2026-11-07). | Owner explicitly approves monetisation or resale work. |
| D-011 | Do not claim an API is live, verified or available unless evidence supports it. | Owner confirmed in the Product Engineering project rule (2026-11-07). | Standing quality rule; reopen only if the owner changes public-claim policy. |
| D-012 | `docs/engineering/assessment-and-plan.md` is the current engineering assessment. | Product owner decision, 2026-11-07. | A later assessment replaces it. |
| D-013 | Next.js, TypeScript, PostgreSQL, Drizzle, Zod, Vitest, and Playwright are the provisional technical direction. | Product owner decision, 2026-11-07. This is not approval to implement that stack. | Owner chooses a different stack, or Phase 1 approval names a revision. |
| D-014 | Phase 1 (Next.js scaffold and PostgreSQL schema) is not approved. Implementation waits until Experiment 1 is completed and reviewed. | Product owner decision, 2026-11-07. Until then: maintain the static prototype; run Experiment 1 (8–10 participants) for H01 and H02; record requirements, search behaviour, time, and difficulties; analyse which metadata fields affect selection; review results with the owner. Do not initialize Next.js, add PostgreSQL, create production migrations, rewrite the prototype, add a backend, invent providers or verification records, or start MCP. Documentation and experiment preparation are allowed. | Experiment 1 is reviewed against the existing validation-plan thresholds. If they support H01 and H02, prepare Phase 1 specifications for a separate approval. If mixed, refine the segment or problem and consider another experiment. If they do not support the problem, revisit positioning before engineering investment. |
| D-015 | The catalog must stay machine-readable and agent-friendly: structured metadata, search first, detail only after selection. How far automation goes is not decided, and this does not approve building MCP or a runtime now. | Owner context note, 2026-11-07. See `docs/research/owner-context-2026-11-07.md`. | Experiment 1 (H07) shows agents are not how these users find APIs, or the owner drops the constraint. |

## Recommendations not yet accepted

- R-004: First customer-acquisition focus = independent developers and small AI product teams needing Asia / Southeast Asia data (narrower than D-007's listed user types).
- R-005: North-star metric candidate = Weekly Successful API Connections, not catalog size or registrations.
- R-006: Accept the written product proposal and approve customer validation before any production implementation plan.
- R-007: First milestone = Verified Catalog v0 (50–100 human-verified Asia/SEA records) before MCP or provider portal investment.
- R-008: Install project-scoped phuryn/product-engineering `product` skills in this repository.

These are recommendations, not owner decisions. The owner has confirmed product direction (D-001–D-011), the engineering gate (D-012–D-014), and a machine-readable design constraint (D-015). The owner has not accepted the full proposal, has not approved Phase 1, and has not approved a production build. Experiment 1 has not been run; no interview results exist.

## Discovery pass note (2026-11-07)

Product-led discovery completed: inspected repo + prototype; refreshed competitor evidence; wrote `product-proposal.md`, `competitor-analysis.md`, `target-users.md`, `mvp-scope.md`, and `validation-plan.md`. No prototype rewrite and no production backend started.
