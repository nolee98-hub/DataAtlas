# Project status — KnowTheShape

**Reviewed:** 2026-11-14 (D-027 PASS; Staging C **deferred** by D-028 until formal publication)  
**Kind:** Living status snapshot. Does **not** invent demand. Experiment 1 remains unvalidated.  
**Authority:** [decision-log.md](./decision-log.md) · [phase1-approval-2026-11-12.md](./phase1-approval-2026-11-12.md) · [increment4-final-acceptance-2026-11-13.md](./increment4-final-acceptance-2026-11-13.md) · [postgres-product-migrate-authorization-2026-11-14.md](./postgres-product-migrate-authorization-2026-11-14.md) · [validation-plan.md](./validation-plan.md) · [next-milestone-proposal-2026-11-14.md](./next-milestone-proposal-2026-11-14.md)

## One-line state

**Current stage: Phase 1 MVP engineering (approved).** Product direction: **B Access-first Evaluation** (primary), **thin C Connection Guidance**, **A General Directory** (secondary). Experiment 1 **deferred** (**0/10**). H01/H02 not interview-validated. **Increment 4 ACCEPTED** (D-026, 2026-11-13). **D-027 Milestone B PASS** (2026-11-14): `drizzle-kit migrate` applied `0000`–`0003` on isolated PostgreSQL 18.7 database `knowtheshape_migrate_proof`; four product constraints validated via `pg_constraint`; negative FK/CHECK tests rejected then rolled back. Evidence: [../superpowers/reviews/2026-11-14-postgres-product-migrate-verification.md](../superpowers/reviews/2026-11-14-postgres-product-migrate-verification.md). D-027 does **not** authorize staging (C) or deploy. **HK-MTR-NEXTTRAIN** is published locally (`published=true`, suspension cleared, trust VERIFIED). The other four HK curated sources stay under **O1 Shape B**. Historical reviews stay immutable.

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
3. **PostgreSQL evidence (do not conflate):** PGlite composite FK capability **PASS**; owner-provided PostgreSQL 18.7 isolated composite-FK probe **PASS** (`PROBE_EXIT=0`, probe tables only, 2026-11-13); full PostgreSQL product migrations `0000`–`0003` on `knowtheshape_migrate_proof` **PASS** (D-027, 2026-11-14, `pg_constraint` + negative tests). Probe PASS is still not a substitute for product migrate. This proof is local PostgreSQL 18.7 only, not staging/production.  
4. **D-027 Milestone B:** **PASS**. Independent review: [../superpowers/reviews/2026-11-14-d027-evidence-review.md](../superpowers/reviews/2026-11-14-d027-evidence-review.md) (**PASS WITH CONDITIONS**). Does **not** authorize Milestone C (staging), restore/publish, or deploy.  
5. **Staging C:** **Deferred (D-028, 2026-11-14)** until the owner starts formal publication. Working surface is local `web/` only. Do not create Vercel, Neon, Railway, or Render projects. Record: [staging-c-deferral-2026-11-14.md](./staging-c-deferral-2026-11-14.md). Earlier proposal and Buy notes stay as research, not permission: [next-milestone-proposal-2026-11-14.md](./next-milestone-proposal-2026-11-14.md), [staging-host-options-2026-11-14.md](./staging-host-options-2026-11-14.md), [staging-buy-verification-2026-11-14.md](./staging-buy-verification-2026-11-14.md). Experiment 1 remains **0/10 Deferred** (D-024).  
6. **Not authorized by D-026 / D-027:** publisher restore, source publication, production deploy, cloud provisioning, or production database changes.  
7. Do **not** recruit for Experiment 1 unless the owner resumes it. Do **not** add accounts, payments, MCP, or proxy without a new approval.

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

## Recorded research (not decisions)

- 2026-11-14 competitor set: [competitor-analysis.md](./competitor-analysis.md).
- 2026-11-14 growth loops: [growth-loops-2026-11-14.md](./growth-loops-2026-11-14.md). Primary candidate is a usage loop on the shortlist. It is not operable until a public URL exists (D-028) and forwarding is actually observed. No loop coefficient.
- 2026-11-14 research vs app: [research-vs-app-gaps-2026-11-14.md](./research-vs-app-gaps-2026-11-14.md). Decision fields are on the shortlist and detail. Sample evaluation headings say sample fixture. Do not build growth, MCP, or accounts next.
- 2026-11-14 architecture transfer assessment (public-apis principles → KnowTheShape): [../superpowers/reviews/2026-11-14-architecture-transfer-assessment.md](../superpowers/reviews/2026-11-14-architecture-transfer-assessment.md). Recommendation only. Prefer selective CI + wording fixes. Do not copy Markdown-as-database or automatic publisher probes.
- 2026-11-14 source evidence quality audit refresh at HEAD `643799c`: [../superpowers/reviews/2026-11-14-source-evidence-quality-audit-refresh.md](../superpowers/reviews/2026-11-14-source-evidence-quality-audit-refresh.md). Verdict PASS WITH CONDITIONS. Integrity remediation is not the next build. Does not prove H01/H02.
- 2026-11-15 product utility assessment: [../superpowers/reviews/2026-11-15-product-utility-assessment.md](../superpowers/reviews/2026-11-15-product-utility-assessment.md). Utility (faster / more confident Asia shortlist) is **unproven**. Experiment 1 remains 0/10 deferred. Do not treat integrity PASS as utility.
- 2026-11-15 founder dogfood n=1: [../superpowers/reviews/2026-11-15-founder-dogfood-n1.md](../superpowers/reviews/2026-11-15-founder-dogfood-n1.md). Local Discover only. HK arrivals need → shortlist HK-MOB-002 in 39s. Access/coverage/sample labels changed choice. **Not connect-ready** (sample fixture). Not Experiment 1.
- 2026-11-15 HK connect-decision under governance: [../superpowers/reviews/2026-11-15-hk-connect-decision-governance.md](../superpowers/reviews/2026-11-15-hk-connect-decision-governance.md). Verdict at that time was **No** while all five curated HK rows stayed unpublished. Later the same day the owner authorized one local publish, recorded in the next bullet.
- 2026-11-15 owner authorized a structured attestation for **HK-MTR-NEXTTRAIN** only. Reconstructed from stored run `b5c056f5-8724-4de1-ae86-269e20682040` after a matching rescore. Digest matches. Then the owner authorized `requestPublish` for that id only. Local result: trust VERIFIED, suspension cleared, `published=true`. The other four HK curated rows stay suspended and unpublished. `/?q=MTR` shows the Verified card after a dev-server restart. `Hong Kong transport arrivals` still returns only the sample card, because that query requires the token `arrivals`. Later the same day the owner set the source-collection order in `.cursor/rules/source-collection.mdc`. Record: [hk-single-source-restore-decision-brief-2026-11-15.md](./hk-single-source-restore-decision-brief-2026-11-15.md).
- 2026-11-15 founder dogfood 2: [../superpowers/reviews/2026-11-15-founder-dogfood-2.md](../superpowers/reviews/2026-11-15-founder-dogfood-2.md). Query `MTR` shows **HK-MTR-NEXTTRAIN** as Verified. Detail gives a no-key GET for `line=AEL` and `sta=HOK`. Enough for that example call. Coverage stays UNKNOWN for one pair. No publisher probe. Not Experiment 1.
- 2026-11-15 Official Documentation First: [../research/desk-research/2026-11-15-official-docs-hk-dpo-carpark-vacancy.md](../research/desk-research/2026-11-15-official-docs-hk-dpo-carpark-vacancy.md). Candidate **HK-DPO-CARPARK-VACANCY**. Official DPO dataset + Spec 1.2 (2020-01-14). Documented `GET https://api.data.gov.hk/v1/carpark-info-vacancy`, no key, JSON. Docs enough to write a first BYOK call. Availability today unknown. No probe. Not ingested.
- 2026-11-15 Source Profile Readiness Review: [../research/desk-research/2026-11-15-source-profile-readiness-hk-dpo-carpark-vacancy.md](../research/desk-research/2026-11-15-source-profile-readiness-hk-dpo-carpark-vacancy.md). Verdict **READY WITH CONDITIONS**. Existing free-text fields can hold endpoint sample, no-key auth, licence, UNKNOWN coverage, and Real-Time freshness label. Gaps: structured optional params, multi-doc URLs, docs version, rate limits, unknowns array. Do not expand schema before an authorized probe.
- 2026-11-15 Application Success Contract (read-only): [../research/desk-research/2026-11-15-app-success-contract-hk-dpo-carpark-vacancy.md](../research/desk-research/2026-11-15-app-success-contract-hk-dpo-carpark-vacancy.md). Vacancy-mode only. Spec 1.2 body rules + ae-1.0.0 HTTP split. Dual natural / machine form. `vacancy=-1` and type C closed are valid, not FAIL. Empty `results` is structural PASS with coverage UNKNOWN. No probe.
- 2026-11-15 Contract Consistency Review: [../research/desk-research/2026-11-15-contract-consistency-hk-dpo-carpark-vacancy.md](../research/desk-research/2026-11-15-contract-consistency-hk-dpo-carpark-vacancy.md). Verdict **PASS WITH CONDITIONS**. `applicationOk` / `applicationNote` are observer inputs, not evaluator outputs. ae-1.0.0 application has no UNKNOWN. Spec 1.2 machine blocks align. This review is not probe approval.
- 2026-11-15 probe authorization package: [../research/desk-research/2026-11-15-probe-authorization-package-hk-dpo-carpark-vacancy.md](../research/desk-research/2026-11-15-probe-authorization-package-hk-dpo-carpark-vacancy.md). Scope later authorized and executed. See the next bullet.
- 2026-11-15 vacancy-mode probe executed: [../research/desk-research/2026-11-15-probe-hk-dpo-carpark-vacancy.md](../research/desk-research/2026-11-15-probe-hk-dpo-carpark-vacancy.md). Owner authorized the package scope. Judgment GET at `2026-11-14T17:56:09.827Z` returned HTTP 200 JSON, 577 `results`, 746 vehicle objects, 0 Spec field violations. Observer `applicationOk=true`. Coverage UNKNOWN. Freshness UNKNOWN (local-time age max about 731h). Not ingested. Not published.
- 2026-11-15 Evidence Review of that probe: [../research/desk-research/2026-11-15-evidence-review-hk-dpo-carpark-vacancy.md](../research/desk-research/2026-11-15-evidence-review-hk-dpo-carpark-vacancy.md). Verdict **PASS WITH CONDITIONS**. Counts A/B/C and vehicle keys re-add to 746. `applicationOk` stays observer-owned. No response digest / retained body. **731.4h is not an SLA.** Local PGlite has zero carpark/DPO sources, runs, checks, or attestations. Not ingest.
- 2026-11-15 connect-readiness layout audit: [../superpowers/reviews/2026-11-15-connect-readiness-layout-audit.md](../superpowers/reviews/2026-11-15-connect-readiness-layout-audit.md). On local MTR detail at scrollY 0 (vh 978, doc 2345), `Publisher endpoint` sits at ~2158 px and Authentication at ~1265 px. Both are below the first viewport. Fields needed for one BYOK GET exist. They are not the first job on the page. Stranger utility stays UNKNOWN. Recommended next build, if any, is a connect-strip Feature, not Experiment 1 recruitment.
- 2026-11-15 Connect-strip Feature (local, uncommitted): plan [../superpowers/plans/2026-11-15-connect-strip-feature.md](../superpowers/plans/2026-11-15-connect-strip-feature.md). Source Detail mounts `Start a request` after the notice and before Decide / Access Evaluation. Builder `buildConnectStrip` reads only stored `SourceRecord` fields. Local MTR check at scrollY 0: strip fully in first viewport at desktop 1122×978 (strip 377–708), mobile 390×844 (405–779), and 768×1024 (369–700). `npm run verify` PASS (121 tests). Not utility proof. No commit/push.
- 2026-11-15 i18n Shape 1 implemented locally (uncommitted): [../superpowers/plans/2026-11-15-i18n-four-locale-decision.md](../superpowers/plans/2026-11-15-i18n-four-locale-decision.md). Locales `en` (default), `zh-Hant-HK`, `ja`, `zh-Hans` under `/[locale]/…` with hand-rolled catalogs and top-right switcher. UI chrome translates. Endpoints, param names, publisher URLs, and catalog free-text stay original. `npm run verify` PASS (136 tests). Live checks: `/` → `/en`; `/ja` headline Japanese; `/zh-Hant-HK` headline 繁中; `/ja/sources/HK-MTR-NEXTTRAIN` Connect strip still shows raw `GET …/getSchedule.php?line=AEL&sta=HOK`. No commit/push.
