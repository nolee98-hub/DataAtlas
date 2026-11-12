# Owner approval — Phase 1 / MVP development

**Date:** 2026-11-12  
**Status:** **Approved.** Explicit owner authorization under D-014.  
**Working product name:** KnowTheShape (D-005). Owner message used “DataAtlas” as the historical project label; display name remains KnowTheShape.

## Approval summary

The owner formally approved moving from research / static-prototype validation into MVP development, including the applicable Phase 1 engineering scaffolding and implementation scope under D-014.

## Approved product direction (MVP)

| Priority | Scope | Role |
|---|---|---|
| **B** Access-first Evaluation | Primary | Help builders judge whether a source is genuinely usable |
| **Thin C** Connection Guidance | Supporting | Minimum BYOK path to the original publisher |
| **A** General Directory | Secondary | Discovery / shortlist shell only |

This authorizes MVP **implementation**. It does **not** mean H01 or H02 were experimentally validated, and it does **not** establish commercial demand.

## Authorized work

1. Applicable D-014 Phase 1 engineering scope (see stack below).  
2. Application scaffold and core architecture.  
3. MVP capabilities within the approved direction.  
4. Reuse of the existing prototype and research evidence.  
5. Routine technical decisions and reversible implementation work.  
6. Updates to engineering docs, plans, and project status.

## Non-negotiable constraints (still in force)

- BYOK; no credential custody.  
- No proxy or intermediary API re-serving.  
- No KnowTheShape HTTP client that holds user credentials or calls publishers on the user’s behalf.  
- Connect users to original publishers.  
- No accounts, payments, or other out-of-scope capabilities unless separately authorized.  
- Do not invent source verification results; do not present sample data as live verified data.  
- Experiment 1 remains deferred at **0/10**; no automatic recruitment; no fabricated sessions.  
- Existing Experiment 1 success bars unchanged.  
- Implementation must not be presented as proof of demand or willingness to pay.

## Applicable Phase 1 stack (D-013 + this approval)

| Include | Exclude from this approval |
|---|---|
| Next.js, TypeScript, PostgreSQL, Drizzle, Zod, Vitest, Playwright | Accounts / auth product |
| Catalog schema including Access Evaluation fields | Payments, billing, resale |
| Discovery UI (search, filters, detail) with sample labels | MCP server runtime |
| Seed / fixtures clearly marked sample or unverified | Proxy, credential vault, crawler |
| Manual verification records only when evidence exists | Invented providers or invented “verified” results |

## Conflicts with prior decisions (resolved by this approval)

| Prior text | Conflict | Resolution |
|---|---|---|
| **D-014 (2026-11-07):** Phase 1 waits until Experiment 1 is completed and reviewed | Owner now authorizes Phase 1 without Experiment 1 | **D-014 amended** — Phase 1 approved; Experiment 1 stays deferred (D-024 timing) |
| **D-024:** “D-014 is not lifted” | This message lifts Phase 1 scaffolding | Phase 1 unlocked; Experiment 1 design/bars/deferral **unchanged** |
| **D-025:** “Do not start the Phase 1 stack” | This message starts Phase 1 | D-025 remains the record of the earlier static-only approval; Phase 1 now separately approved |
| **D-016:** Next.js / PostgreSQL unapproved | Superseded for Phase 1 stack only | Accounts, crawling, MCP, proxy, resale remain out unless later approved |
| Assessment Phase 1 “after Experiment 1 review” | Superseded | Assessment roadmap Phases 1–3 proceed under this approval; Phase 7 MCP still deferred |

No silent scope expansion beyond the table above. If further work needs accounts, MCP, payments, or proxy, request a separate owner approval.

## Source

Owner chat message: “Owner Approval — DataAtlas MVP Development” (2026-11-12), section “Final authorization: APPROVED — Proceed with DataAtlas MVP development under D-014 and its applicable Phase 1 scope.”
