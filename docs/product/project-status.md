# Project status — KnowTheShape

**Reviewed:** 2026-11-13 (Increment 4 Final Acceptance **ACCEPTED**, D-026)  
**Kind:** Living status snapshot. Does **not** invent demand. Experiment 1 remains unvalidated.  
**Authority:** [decision-log.md](./decision-log.md) · [phase1-approval-2026-11-12.md](./phase1-approval-2026-11-12.md) · [increment4-final-acceptance-2026-11-13.md](./increment4-final-acceptance-2026-11-13.md) · [validation-plan.md](./validation-plan.md)

## One-line state

**Current stage: Phase 1 MVP engineering (approved).** Product direction: **B Access-first Evaluation** (primary), **thin C Connection Guidance**, **A General Directory** (secondary). Experiment 1 **deferred** (**0/10**). H01/H02 not interview-validated. **Increment 4 ACCEPTED** (D-026, 2026-11-13) with documented residuals: F13–F18 remediation, hardening, and conditions closure A/B/C including the `?auth=` query fix. Five HK sources remain under **O1 Shape B suspension** until a separate restore authorization. Acceptance record: [increment4-final-acceptance-2026-11-13.md](./increment4-final-acceptance-2026-11-13.md). Historical reviews stay immutable.

## Three layers (keep separate)

| Layer | Status |
|---|---|
| Evidence-led research | Background; do not reopen completed tracks without an engineering reason |
| Experiment 1 | Deferred **0/10** — bars unchanged; no auto-recruitment |
| Phase 1 scaffold + MVP build | **Approved** (amended D-014) — Increment 4 **ACCEPTED** (D-026) with residuals |

## Confirmed direction (summary)

| Topic | Status |
|---|---|
| Product | Discovery catalog; Access-first Evaluation primary (D-006 + amended D-014) |
| Users | Developers, AI agent builders, small SaaS teams (D-007) |
| Region | Asia/SEA vision (D-004, D-020); HK exploration market (D-022) |
| Name | KnowTheShape working name (D-005) |
| Integration | BYOK, no proxy, no key custody (D-008, D-010) |
| Validation timing | Experiment 1 deferred (D-024); MVP may proceed without it |
| Engineering | D-013 stack; Phase 1 **approved**; no accounts / MCP / payments in this approval |

## Highest-priority next work

1. **Done (Increment 1–3):** scaffold, DB catalog, Access Evaluation reliability.  
2. **Accepted (Increment 4, D-026):** Trust ledger; attestation + publish gate; O1 Shape B suspension of five HK curated sources; D2 STALE detail; ledger Discover chips; conditions closure including secret gate and `?auth=` query fix. Residuals remain (below).  
3. **PostgreSQL evidence (do not conflate):** PGlite composite FK capability **PASS**; owner-provided PostgreSQL 18.7 isolated composite-FK probe **PASS** (`PROBE_EXIT=0`, probe tables only, 2026-11-13); full PostgreSQL product migrations `0002`/`0003` **NOT VERIFIED**. Do not treat probe PASS as product-schema migrate PASS.  
4. **Not authorized by D-026:** publisher restore, source publication, production deploy, or production database changes. A later owner decision is required before any of those.  
5. Do **not** recruit for Experiment 1 unless the owner resumes it. Do **not** add accounts, payments, MCP, or proxy without a new approval. Do **not** start the next milestone from this acceptance alone.

## Owner approvals still open

| Item | Notes |
|---|---|
| Accounts / auth product | Explicitly out of current Phase 1 approval |
| MCP server runtime | Deferred until catalog schema + content are stable |
| Payments / resale | Blocked (D-010) |
| Resume Experiment 1 | Owner choice only |
| R-004 / R-005 / R-007 / R-009 | Still recommendations |
| Formalize Bar B / trust statuses in decision log | Optional separate act |

## Operating principle

Build the approved MVP. Do not claim demand. Do not invent verification. Prefer reversible increments with tests.
