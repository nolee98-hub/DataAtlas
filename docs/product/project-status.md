# Project status — KnowTheShape

**Reviewed:** 2026-11-12 (Phase 1 / MVP development approved)  
**Kind:** Living status snapshot. Does **not** invent demand. Experiment 1 remains unvalidated.  
**Authority:** [decision-log.md](./decision-log.md) · [phase1-approval-2026-11-12.md](./phase1-approval-2026-11-12.md) · [validation-plan.md](./validation-plan.md)

## One-line state

**Current stage: Phase 1 MVP engineering (approved).** Product direction: **B Access-first Evaluation** (primary), **thin C Connection Guidance**, **A General Directory** (secondary). Experiment 1 **deferred** (**0/10**). H01/H02 not interview-validated.

## Three layers (keep separate)

| Layer | Status |
|---|---|
| Evidence-led research | Background; do not reopen completed tracks without an engineering reason |
| Experiment 1 | Deferred **0/10** — bars unchanged; no auto-recruitment |
| Phase 1 scaffold + MVP build | **Approved** (amended D-014) — active |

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

1. **Done (Increment 1):** `web/` scaffold + Access Evaluation UI on sample seeds.  
2. **Done (Increment 2):** DB-backed catalog (PGlite default / Postgres via `DATABASE_URL`) + Playwright E2E.  
3. **Done (Increment 3):** Access Evaluation reliability — contract statuses, evidence runs, compare, explainability UI.  
4. Next options: real curated sources only with evidence; OpenAPI import — still no invented verification.  
5. Do **not** recruit for Experiment 1 unless the owner resumes it. Do **not** add accounts, payments, MCP, or proxy without a new approval.

## Owner approvals still open

| Item | Notes |
|---|---|
| Accounts / auth product | Explicitly out of current Phase 1 approval |
| MCP server runtime | Deferred until catalog schema + content are stable |
| Payments / resale | Blocked (D-010) |
| Resume Experiment 1 | Owner choice only |
| R-004 / R-005 / R-007 / R-009 | Still recommendations |

## Operating principle

Build the approved MVP. Do not claim demand. Do not invent verification. Prefer reversible increments with tests.
