# Review — Next milestone proposal Staging C (2026-11-14)

**Review date:** 2026-11-14  
**Artifacts reviewed:**  
- `docs/product/next-milestone-proposal-2026-11-14.md`  
- `docs/product/next-milestone-proposal-2026-11-14.html`  
**Review type:** Governance and technical readiness review  
**throughput checkpoint:** n/a, read-only investigation  

**Overall verdict:** **CONDITIONAL — not ready for a clean Level 3 authorize-as-written**  
**Recommendation to the owner:** Do **not** issue Staging C authorization until the proposal (or the authorization text itself) binds the missing isolation, cost, and teardown controls below. Directionally, non-production staging remains a reasonable next *engineering* milestone after D-027. It is not demand validation.

## Repository state (measured)

| Item | Value |
|---|---|
| Branch | `main` · ahead of `origin/main` by 1 |
| HEAD | `b90d942` |
| Working tree | Modified `project-status.md`; untracked proposal MD/HTML and D-027 evidence review |

No deploy, provision, commit, or push was performed by this review.

## Context preserved

| Record | Standing |
|---|---|
| D-026 | Increment 4 ACCEPTED. Historical migrate residual text remains as written at acceptance. |
| D-027 | Product migrate on `knowtheshape_migrate_proof` **PASS**. Does not authorize staging. |
| D-027 evidence review | **PASS WITH CONDITIONS** |
| Proposed Staging C | **Unauthorized** |
| Experiment 1 | **0/10 Deferred** |

## Criterion scores

### A. Scope and authorization boundaries — PASS WITH NOTES

**Strengths (observed in the MD).**

- Status line says draft, not approved, not authorized.
- Explicit non-authorization section.
- Out of scope lists production, restore/publish, Experiment 1 recruitment, accounts, MCP, payments, proxy.
- Draft owner decision forbids restore/publish, production promotion, and keeps Experiment 1 Deferred.
- Distinguishes reachability proof from H01/H02.

**Gaps / ambiguities.**

1. “Provider choice at execution time” leaves the authorization without a named default stack. An executor could pick a platform with different free-tier expiry or credential models.
2. Draft text “D-026 and D-027 are not amended except by this staging authorization’s scope” can be read as soft-amending D-026/D-027. Prefer “does not amend D-026 or D-027; adds a new decision only.”
3. HTML recommendation is more imperative (“Authorize non-production Staging”) than the MD draft posture. Fine for a decision UI if badges say unauthorized. Risk. Owner skims HTML only and treats tone as approval pressure.
4. No explicit ban on using `knowtheshape_migrate_proof` or local `kn_test` proof credentials as the staging database. **Material gap.** See Criterion C.

**Does not accidentally authorize** production, Experiment 1 execution, MCP/accounts/payments/proxy, or restore, when the MD and draft decision are read together. Inferred. Ambiguity lives in omissions, not in affirmative over-claims.

### B. Hosting and operating costs — FAIL (insufficient for Level 3)

| Required cost control | Present? |
|---|---|
| Named app host + list price | Partial. “Managed Next” / “$0–$20/mo” estimate only |
| Named DB host + list price | Partial. Same band |
| Domain cost | Says optional / not required for v0 |
| Expected monthly cost | Estimate only (`Often $0–$20/mo`) |
| Initial setup cost | Missing |
| Free-tier limitations / expiry | Missing (e.g. commercial Hobby fair-use; free Postgres expiry on some hosts) |
| Usage / surprise billing risks | Missing |
| Maximum spending ceiling | **Missing** |
| How to stop/delete to end charges | **Missing** |

**Classification.** Cost band is an **estimate / agent inference**, not a verified price quote in this review. Prior session pricing research (Vercel/Neon/Render, 2026-11-13) is not restated with dates in the proposal.

**Judgment.** Proportionate hosting can be cheap. The proposal is not yet affordable-as-governed because it lacks a spend ceiling and teardown. Owner cannot approve “up to X” without X.

### C. Data isolation and database safety — FAIL (blocking for Level 3)

| Required control | Present? |
|---|---|
| Dedicated staging database | Implied (“dedicated staging PostgreSQL”) |
| Forbidden use of `knowtheshape_migrate_proof` | **Missing** |
| Forbidden production DB | Implied via non-production / no production promotion |
| No reuse of migration-proof credentials | **Missing** |
| No publisher credentials in staging | Present (BYOK / no publisher keys) |
| Clear DB naming / env separation | Weak. No required name such as `knowtheshape_staging` |
| Cleanup / reset procedure | **Missing** |

**Hard rule for KnowTheShape.** `knowtheshape_migrate_proof` exists only for D-027. It must not become the application staging database. The proposal never says that. Measured by absence in MD/HTML/draft decision.

### D. Security and BYOK — PASS WITH CONDITIONS

**Preserved (observed).**

- Server-only secrets. No publisher keys. BYOK copy.
- No accounts / MCP / payments / proxy in scope.
- D-011 labelling called out as risk mitigation.

**New trust boundary.** Public internet → hosted Next app → managed Postgres. The proposal does not require any access gate (Vercel Deployment Protection, basic auth, or allowlist). For sample-only data this may be acceptable. It is still a new exposure surface for scrape, abuse, and accidental over-sharing of curated metadata.

**Missing.**

- Explicit ban on logging `DATABASE_URL` or secrets.
- Staging access control choice (public vs protected preview).
- Backup/retention stance for staging (keep short; no long retention of accidental secrets).

BYOK / no credential custody / no proxy are **not contradicted**. Conditions are exposure and logging controls.

### E. Deployment and operational readiness — PASS WITH CONDITIONS

**Present.**

- Build/deploy of current `web/`.
- Env via host secrets.
- `drizzle-kit migrate` path referencing D-027.
- Acceptance criteria for URL, labels, migrations, BYOK, no restore, rollback note, Experiment 1 still Deferred.
- Engine version drift called out as risk.

**Missing or weak.**

- Concrete health-check definition (path, expected status).
- Post-migrate staging constraint smoke (at least the four product constraints).
- Explicit “no connection string may point at `knowtheshape_migrate_proof` or local `:54329` proof roles” check.
- Teardown / delete procedure.
- Observability minimum (where logs live; retention).
- Smoke test list beyond “Discover + detail loads.”

Acceptance criteria are testable at a coarse level. They are not yet a full verifiable unit plan for execution.

### HTML companion (`frontend-design`) — PASS WITH NOTES

**Strengths.** Distinct tokens (sea/ink/paper grid). Brand-first title. Clear recommendation block. Jobs map. Decision copy control. Sample label on staging preview. Unauthorized badges present.

**Issues.**

- Recommendation tone is stronger than MD governance posture.
- Compare table omits Option F (fine for brevity).
- Cost, isolation bans, and spend ceiling are absent from the HTML. Owner who decides from HTML alone lacks the binding controls.

## Tradeoffs (C vs D vs E)

| Route | Best when | Main failure mode |
|---|---|---|
| C Staging | Owner needs always-on URL | Spend and exposure before demand |
| D Experiment 1 local | Owner prioritizes H01/H02 learning | No durable public URL |
| E Hardening | Known local UX blockers | Delay both reachability and demand |

**Reviewer judgment.** The proposal’s preference for C over D is driven by owner preference for non-laptop hosting (proposal E5), not by demand evidence. That is legitimate if the owner accepts hosting-before-learning. It is not the only rational next step. Local Experiment 1 remains the higher learning-value unit.

## Required amendments before Level 3 authorize-as-written

Bind these in the proposal **or** in the owner decision text.

1. **Isolation.** Staging DB must be a new dedicated database (suggested name `knowtheshape_staging`). Forbidden targets. `knowtheshape_migrate_proof`, local proof port/role reuse, production, and any shared “dev” DB used for personal experiments without documentation.
2. **Spend ceiling.** State a monthly maximum (example `$25 USD` unless owner sets another number) and require teardown steps that stop recurring charges.
3. **Default providers.** Name a default pair (e.g. managed Next + managed Postgres) with “or owner-chosen equivalent” and free-tier caveats dated when approved.
4. **Access posture.** Choose public sample staging vs protected preview. Record the choice.
5. **Post-migrate smoke.** Re-check four product constraints and a Discover/detail load on staging.
6. **Decision wording.** Replace the “except by this authorization’s scope” clause with “adds a new decision. Does not amend D-026 or D-027.”

## Owner decision guidance

| Question | Reviewer answer |
|---|---|
| Is Staging C conceptually justified after D-027? | **Yes**, as reachability engineering, if the owner still wants always-on hosting. |
| Is the current proposal text enough to authorize safely? | **No.** Isolation, spend ceiling, and teardown are missing. |
| Should the owner authorize C today as written? | **No.** |
| Should the owner authorize C with binding conditions? | **Yes, if** the authorization text includes the six amendments above. |
| Should Experiment 1 wait for staging? | **Not required.** Local Experiment 1 can proceed without C. Staging can still help later recruitment. |

### Copyable conditional authorization (DRAFT — NOT APPROVED)

```text
Owner Decision — Milestone C Staging (CONDITIONAL DRAFT — NOT APPROVED)

I authorize non-production staging of KnowTheShape web/ only if all of the following hold:

1. Dedicated staging PostgreSQL database (not knowtheshape_migrate_proof, not production).
2. Monthly spend ceiling: USD ___ (owner fills). Teardown runbook required.
3. Sample and O1-suspended labels remain. No restore/publish.
4. No accounts, MCP, payments, proxy, or publisher credential custody.
5. No production promotion.
6. Experiment 1 remains 0/10 Deferred until separately resumed.
7. This decision does not amend D-026 or D-027.

Choice: AUTHORIZE C WITH THESE CONDITIONS / REJECT C / CHOOSE D (Experiment 1 local) INSTEAD
```

## Explicit non-actions of this review

- Did not authorize Staging C.
- Did not create cloud accounts or spend money.
- Did not deploy, migrate a staging DB, restore sources, or resume Experiment 1.
- Did not rewrite D-026 or D-027.
- Did not commit or push.

## Skill application summary

| Skill | Location | Read | Influence |
|---|---|---|---|
| prove-it-works | pstack leaf | Yes | Required claims be checked against proposal text and repo state. Flagged estimates vs verified prices. |
| sequence-verifiable-units | pstack leaf | Yes | Separated review → owner decision → future execution. Listed missing acceptance units. |
| propose | `~/.agents/skills/propose` | Yes | Evaluated options/tradeoffs. Kept owner-only decisions explicit. |
| technical-writing | pstack (prior session + this review’s output standards) | Applied to this review doc | Clear verdict and binding amendment list. |
| frontend-design | user store / attached prior | Applied to HTML review notes | Hierarchy and decision-UI tone notes. |
| how (investigation playbook) | not fully re-read this turn | Limitation recorded | Used recommendation + tradeoffs form instead of system-how deep dive. |
| Dedicated security/infra skill in `.agents/skills` | not found | N/A | Used assessment-and-plan security table + product BYOK rules. |
