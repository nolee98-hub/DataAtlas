# Background application plan — Discovery Bridge v0

**Updated:** 2026-11-08  
**Status:** Discovery Bridge behaviour approved; Phase 1 app build approved (amended D-014, 2026-11-12). Static page remains a reference.  
**Source:** Owner draft `spec-discovery-bridge-v0`; Phase 1 lift in [phase1-approval-2026-11-12.md](../product/phase1-approval-2026-11-12.md).  
**Foreground now:** implement layer 1 + Access Evaluation in `web/`. Keep `prototype/index.html` as reference.  
**Execution plan:** [../superpowers/plans/2026-11-12-phase1-mvp-foundation.md](../superpowers/plans/2026-11-12-phase1-mvp-foundation.md).

## Stage gate (build vs buy)

| Check | Result |
|---|---|
| Problem | Help a person say a need in everyday language and see 3–5 APIs plus how to start |
| Production pieces asked for now | None. Spec forbids backend, accounts, crawling, proxy, scoring |
| Allowed now | Shape Experiment 1 observations; keep using `prototype/index.html` |
| Custom NL backend | **Defer** until Experiment 1 is reviewed and Phase 1 is explicitly approved |
| “Obtain the API through KnowTheShape” | **Defer.** Conflicts with BYOK and no resale (D-008, D-010). Needs its own decision |

| Option | Type | Fit now | Recommendation |
|---|---|---|---|
| Existing HTML prototype search | Custom prototype | Sample data only | **Use** for tests |
| APIs.json / OpenAPI field names | Standard | Machine-readable (D-015) | **Prefer** over a private schema |
| APIs.io / Postman / RapidAPI | Existing directories | Discovery substitutes | **Compare in interviews**, do not wrap |
| New Next.js + Postgres bridge | Custom app | Blocked by D-014 | **Defer** |
| Apply-on-behalf / proxy | Marketplace runtime | Breaks D-008, D-010 | **Do not build** |

Next skill after this plan: stay on validation. Do not load an implementation skill.

## What the spec asks for (layer 1 only)

Help an individual or small SME answer, in plain language:

1. What APIs exist for this need?  
2. How do I apply or get access?  
3. How do I start?  
4. How do I use it?

**In a later app (not now):** natural-language need → 3–5 candidates. Each candidate: name, one-sentence use, how to start (official link + short explanation), Access clarity, documentation clarity. Output stays structured so an agent could read it later (D-015).

**Out:** applying for the user, proxy or resale, scoring engine, database, accounts, crawling, production deploy.

## How this maps onto the engineering roadmap

This does **not** approve any phase.

| Later phase (already in the assessment) | Discovery Bridge piece |
|---|---|
| Phase 0 (now) | Watch whether people can state a need and understand “how to start” on the **sample** prototype. Record continue / abandon / reason. Do not change Experiment 1 bars. |
| Phase 1 — not approved | App shell only. No bridge logic required to “pass” Phase 1. |
| Phase 2–3 | Catalog records that can show name, use, access, docs link, how to start. Search can stay keyword-first. |
| After catalog usefulness | Natural-language query over those structured fields. Still no proxy. |
| Separate decision | “Obtain the API through KnowTheShape” — not part of this spec. |

## Claim kinds

| Claim in the draft | Kind |
|---|---|
| Phase 1 is not approved | Confirmed (D-014) |
| BYOK, no resale | Confirmed (D-008, D-010) |
| Machine-readable output, no MCP yet | Confirmed direction (D-015) |
| Users are individuals and small SMEs who prefer plain language and may have low technical background | **Not a decision.** D-007 is still developers, AI agent builders, and small SaaS teams. Treat the broader SME wording as a **hypothesis** to test in Experiment 1, not a silent change of beachhead (R-004 / S1 remains the recruitment recommendation). |
| “Owner interview notes (2026-11-08)” | **Missing from the repository.** This plan does not treat any interview as done. If those notes exist, add them before updating hypothesis status. |

## What to watch in Experiment 1 (no new bars)

Existing bars stay in [validation-plan.md](../product/validation-plan.md).

Extra notes only:

- Could they describe the need in everyday language?  
- After a result, could they say which option fits and how they would start?  
- Continue, abandon, or why?

Sample listings stay **illustrative**. A plain-language answer on sample cards is not proof the catalog works.

## Acceptance for a future build (not authorized)

Only after Experiment 1 review **and** a separate Phase 1 approval:

1. A need in plain language returns at most 3–5 published sources.  
2. Each source shows name, one-sentence use, access, docs clarity, and an official “how to start” link.  
3. No path applies, proxies, or stores upstream credentials.  
4. Unverified sources are labelled unverified (D-011).  
5. Response shape is structured data, not only prose.
