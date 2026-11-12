# MVP approval request

**Date:** 2026-11-12  
**Status:** Owner approved the static scope on 2026-11-12. Recorded as **D-025**. This file remains the request, not the decision.  
**Owner sentence:** “I approve Discovery Bridge on the static MVP only. Do not start the Phase 1 stack.”  
**Does not change:** D-014, D-016, D-024, Experiment 1 bars, or hypothesis status. The Phase 1 lift sentence was not used.

## Why this exists

The owner asked to stop writing more validation plans and to deal with MVP approval and implementation scope.

Experiment 1 is still **0/10**, deferred (D-024). Phase 1 scaffolding is still **not** approved (D-014). Desk research is not a substitute for that approval.

## Recommended scope to approve first

**Name:** Discovery Bridge on the existing static prototype.

**In**

- Plain-language need in.  
- Show 3–5 candidates.  
- Each candidate: name, one-sentence use, how to start (link + short explanation), access clarity, documentation clarity.  
- Sample or unverified labels stay visible (D-011).  
- Local notes only: continue / abandon / why.  
- Fields stay structured enough for a later agent (D-015). No MCP server.

**Out**

- Next.js, PostgreSQL, accounts, migrations.  
- Applying for an API on the user’s behalf.  
- Proxy, resale, payments, credential storage.  
- Invented providers or invented “verified” results.  
- Scoring engine, crawler, provider portal.

This matches D-016 (prototype before the Phase 1 stack) and D-008 / D-010.

## Not recommended as the first yes

**Verified Catalog v0** (50–100 real checked records, OpenAPI import, claim flow) and the **Phase 1 stack** (Next.js + PostgreSQL) are a larger commitment. D-014 says lifting that gate needs a separate written approval. H01 and H02 are still untested with users.

## Exact sentence that approves the recommended scope

Reply with:

`I approve Discovery Bridge on the static prototype only. Do not start the Phase 1 stack.`

## Exact sentence that also opens the app stack

Reply with both lines:

`I approve Discovery Bridge on the static prototype only.`

`I also lift D-014 for Phase 1 scaffold only: Next.js, TypeScript, PostgreSQL, Drizzle, Zod, Vitest, Playwright. No proxy, payments, MCP, or invented providers.`

Until one of those sentences is in the decision log, implementation of a new app does not start.
