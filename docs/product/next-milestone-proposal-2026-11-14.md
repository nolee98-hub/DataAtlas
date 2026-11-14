# Next milestone proposal — KnowTheShape (2026-11-14)

**Status:** Historical draft. **Execution deferred by D-028** (2026-11-14) until formal publication. Not authorized.  
**Prototype companion:** [next-milestone-proposal-2026-11-14.html](./next-milestone-proposal-2026-11-14.html) (sample-labelled decision UI)  
**Supersedes for sequencing advice:** [next-milestone-proposal-2026-11-13.html](./next-milestone-proposal-2026-11-13.html) (Milestone B was the prior recommendation and is now complete)

## Current state

| Layer | Status | Source |
|---|---|---|
| Phase 1 engineering | Approved (D-014) | decision-log |
| Increment 4 | ACCEPTED (D-026) | acceptance record |
| Product migrate on Postgres | **PASS** on `knowtheshape_migrate_proof` (D-027) | verification report |
| Independent D-027 review | **PASS WITH CONDITIONS** | [d027-evidence-review](../superpowers/reviews/2026-11-14-d027-evidence-review.md) |
| Experiment 1 | **0/10 Deferred** (D-024) | validation-plan / decision-log |
| HK curated sources | O1 Shape B suspended | O1–O5 / curate scripts |
| Product direction | B Access-first Evaluation primary; thin C Connection Guidance; A secondary | D-014 |
| Hard boundaries | BYOK, no credential custody, no proxy; no accounts / MCP / payments | D-008, D-010, D-014 |

Git at proposal writing (measured). Branch `main`, HEAD `b90d942`, ahead of `origin/main` by 1, working tree clean.

## D-027 review conclusion

Independent review supports the recorded D-027 PASS for durable schema and validated product constraints on the isolated proof database. Conditions. Negative tests were not re-run in the review. Pre-migrate emptiness is historical. Local PostgreSQL 18.7 proof is not staging proof and not demand proof.

**D-027 does not authorize Milestone C.**

## What was shared / already exists

| Input | Where |
|---|---|
| Owner ask for evidence review + next milestone proposal | this task |
| Prior sequencing (baseline → Postgres → decide 3\|4) | prior owner chat / 2026-11-13 proposal |
| Owner preference for an internet-accessible app (not laptop-bound) | 2026-11-13 next-milestone brief (E6) |
| Product thesis | `product-proposal.md` |
| D-027 PASS evidence | `2026-11-14-postgres-product-migrate-verification.md` |

## Evidence used in this proposal

| # | Claim | Kind | Source, date |
|---|---|---|---|
| E1 | D-027 product migrate PASS on proof DB | observed | verification report + independent read-only re-check, 2026-11-14 |
| E2 | Independent review PASS WITH CONDITIONS | observed | d027-evidence-review, 2026-11-14 |
| E3 | Experiment 1 still 0/10 Deferred | observed | D-024, project-status, 2026-11-14 |
| E4 | H01/H02 untested by interviews | observed | product-proposal §B |
| E5 | Owner wants hosting that does not depend on a personal PC | owner preference | 2026-11-13 milestone brief |
| E6 | Staging/production not authorized by D-026 or D-027 | observed | decision records |
| E7 | Five HK sources remain suspended; restore needs Level 3 | observed | O1 / project-status |
| E8 | Managed Next + managed Postgres fits D-013 stack | agent inference from E1 and assessment-and-plan | assessment-and-plan deploy notes |
| E9 | A staging URL alone proves demand | unsupported assumption | named only; reject |

**Weakest consequential assumption for the recommendation:** that a stable shared URL is worth a Level 3 staging authorization before Experiment 1 resumes (from E5). If the owner prefers zero hosting spend, the recommendation flips to local Experiment 1 first.

## Milestone options

### Option C — Staging deployment (non-production)

Host the Next.js app and a managed Postgres away from the owner laptop. Apply product migrations on a dedicated staging database. Serve sample and suspended-labelled catalog only. No restore/publish of O1 sources. No accounts/MCP/payments.

**Proves.** The app can stay reachable without the owner PC. Env/secret wiring and migrate-on-host work at MVP scale.  
**Does not prove.** H01/H02, willingness to pay, production readiness, or that suspended sources should be public.

**Auth required.** New Level 3 owner decision. D-027 is insufficient.

### Option D — Experiment 1 / demand validation

Resume the existing Experiment 1 kit against a usable Access-first surface. Prefer local `web/` or a temporary share. Measure shortlist time and whether access/coverage/freshness change choices (existing bars).

**Proves.** Behavioural evidence on H01/H02 if bars are met.  
**Does not prove.** Hosting durability or production ops.

**Auth required.** Owner resume of Experiment 1 (D-024). Do not auto-recruit.

### Option E — Owner-preview hardening

Close only current, evidence-backed usability or safety gaps before C or D (sample labels, suspend visibility, BYOK copy, local runbook). No new product scope.

**Proves.** Local demo reliability.  
**Does not prove.** Demand or always-on hosting.

### Option F — Per-source restore (not recommended as next)

Requires separate Level 3 restore authorization, fresh sealed observations, and publish gates. Higher integrity risk. Wrong next step for learning demand.

## Comparison matrix

| Criterion | C Staging | D Experiment 1 | E Hardening | F Restore |
|---|---|---|---|---|
| Strategic value | Always-on product presence | Validates thesis | Polish | Supply truth |
| User-learning value | Low alone | **High** | Low–medium | Low until users return |
| Technical risk reduction | Hosting/migrate ops | None on host | Local UX | Schema already proven |
| Operational complexity | Medium | Medium (recruit) | Low | High |
| Cost | Often $0–$20/mo list prices | Time | $0 | Time + integrity risk |
| Time to useful evidence | Days to URL | Days–weeks to sessions | Hours–days | Days per source |
| Depends on | D-027 PASS (done); Level 3 | Usable demo; owner resume | Local app | Level 3 restore |
| Governance | **Level 3 deploy** | Owner resume E1 | Usually inside D-014 | **Level 3 restore** |
| Main risk | Build hosting before demand | Recruit without stable URL | Busywork | Publish unverified |
| Success proves | Reachability | Behaviour on H01/H02 | Demo polish | Source integrity |
| Success does **not** prove | Demand | Always-on ops | Demand or hosting | Demand |

## Recommendation

**Recommended next milestone: Option C — non-production Staging**, under a **new Level 3 owner decision**.

### Answers to the required questions

1. **Proceed to staging now?** Yes, as the next *authorized engineering* milestone, only after a separate Level 3 decision. Not under D-027.
2. **Demand validation before or after staging?** **After URL exists, or in parallel once a stable preview is up.** Do not treat staging as Experiment 1. Keep bars unchanged. If the owner refuses hosting spend, flip to Option D on localhost first.
3. **Minimum useful next milestone?** A single non-production staging environment that boots the existing `web/` app against managed Postgres with product migrations applied, sample/suspended labels intact.
4. **Smallest safe scope?** One app service + one staging DB. Server-only `DATABASE_URL`. No custom domain required for v0. No restore. No accounts. No MCP. No payments. No production alias.
5. **Explicitly out of scope.** Production, restore/publish, Experiment 1 auto-recruit, proxy, credential custody, scope changes to D-014/D-024/D-026.
6. **Owner decision required.** Approve or reject a Level 3 staging authorization text (draft below). Separately decide when to resume Experiment 1.

### Why staging despite Experiment 1 at 0/10

Owner preference E5 is operational. The product is intended to be reachable without a personal PC. D-027 removed the schema blocker for managed Postgres. Staging produces a durable demo surface for later Experiment 1 without claiming demand. The risk is hosting cost and premature polish. Mitigate with free/hobby tiers and sample-only content.

### Why not Experiment 1 alone as the formal “next engineering milestone”

Experiment 1 is still the demand gate and should resume soon. It is a research authorization, not a deploy milestone. It can run on localhost. The engineering sequence after D-027 is still “make the app reachable,” then “measure whether people use Access-first Evaluation.”

## Proposed scope (if C is approved later)

**In scope**

- Provision non-production app host + managed Postgres (provider choice at execution time from current official docs).
- Apply product migrations `0000`–`0003` to the staging DB using the same `drizzle-kit migrate` path proven in D-027.
- Deploy current `web/` with sample labels and O1 suspensions preserved.
- Health check. HTTPS from the host. Server-only secrets.
- Short runbook. Rollback note (redeploy previous build; DB forward-only unless a tested down migration exists).

**Out of scope**

- Production promotion
- Custom domain purchase (optional later)
- Restore/publish of suspended HK sources
- Accounts, MCP, payments, proxy
- Experiment 1 recruitment (separate resume)
- Treating staging traffic as demand proof

## Dependencies

- D-027 PASS (done)
- Level 3 staging authorization (missing)
- Owner-supplied cloud account actions (missing; not agent-authorized here)
- No dependency on Experiment 1 completion (D-024 allows engineering without it)

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Hosting before demand | Keep spend low; time-box; run Experiment 1 soon after URL |
| Accidental restore/publish | Forbid `--publish` and restore in staging auth text |
| Secret leak | Server env only; never commit `.env` |
| Postgres version drift vs 18.7 proof | Record staging engine version; re-check critical constraints after migrate |
| Users think sample sources are live | Keep D-011 labels; no “verified live” copy |

## Acceptance criteria (for a future C execution)

1. Staging URL loads Discover and a source detail page with sample/suspended labels visible.
2. Staging DB identity documented. Product migrations applied. Critical constraints present.
3. No publisher keys in the app. BYOK copy only.
4. No restored/published O1 sources unless a separate restore decision exists.
5. Written rollback note exists.
6. Explicit statement that Experiment 1 remains Deferred until separately resumed.

## Required owner decision (not recorded as approved)

Copyable draft:

```text
Owner Decision — Milestone C Staging Authorization (DRAFT — NOT APPROVED)

I authorize / I do not authorize non-production staging deployment of KnowTheShape web/
to an internet-accessible host with a dedicated staging PostgreSQL database.

Constraints if authorized:
- Sample and O1-suspended labels remain.
- No restore/publish of suspended HK sources.
- No accounts, MCP, payments, or proxy.
- No production promotion.
- Experiment 1 remains 0/10 Deferred until I separately resume it.
- D-026 and D-027 are not amended except by this staging authorization’s scope.

Choice: AUTHORIZE C / REJECT C / AUTHORIZE D (Experiment 1 resume) INSTEAD
```

## Explicit non-authorization

This proposal does **not** authorize staging, cloud provisioning, restore, Experiment 1, commits, pushes, or scope changes. Execution waits for a separate owner decision.

## Hypotheses touched

| ID | Note |
|---|---|
| H01 / H02 | Untested. Staging does not test them. Experiment 1 does. |
| NM-H2 (prior) | Shared URL helps recruitment. Still untested. |

## Open decisions for the owner

1. Authorize Level 3 staging (C), or reject and resume Experiment 1 on localhost (D), or request hardening-only (E)?  
   **Agent recommendation.** Authorize C with the draft constraints, then schedule Experiment 1 resume once a URL exists.
2. If C is authorized, prefer free/hobby managed Next + managed Postgres, or a single-platform host?  
   **Agent recommendation.** Managed Next + managed Postgres to match D-013 and D-027’s Postgres proof path.
