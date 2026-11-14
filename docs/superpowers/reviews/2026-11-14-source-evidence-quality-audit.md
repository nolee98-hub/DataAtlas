# Source Evidence Quality Audit

**Date:** 2026-11-14  
**Mode:** Read-only evidence-integrity audit  
**Method:** Prove It Works (direct evaluation of fixtures and stored runs; no publisher re-probe)  
**Branch:** `main`  
**HEAD at audit start:** `83c57b2` (ahead of `origin/main` by 3)  
**Uncommitted at audit start (unchanged by this audit):** `AGENTS.md`, `web/src/app/globals.css`

This audit does **not** change code, fixtures, schema, database contents, or Git history. It does **not** restore suspended sources or claim Experiment 1 demand proof.

Core boundary (owner-confirmed product rule): **A sample run existing does not mean the publisher has been verified.**

---

## A. Executive verdict

**PASS WITH CONDITIONS**

No critical displayed conclusion was found that treats a sample fixture as a live publisher verification, or that equates HTTP 200 with application success in the scored evaluation path. Rule `ae-1.0.0` keeps HTTP and application as separate dimensions. Sample UI titles and notices label fixtures. The five curated Hong Kong sources remain O1 Shape B suspended (`published=false`, suspension flag set) and are not presented as currently Verified on Discover.

Conditions (limitations, not automatic FAIL):

1. Curated detail still uses VerificationPanel heading `Access Evaluation · evidence-backed` while EvaluationPanel uses `Access Evaluation · recorded evidence`.
2. Sample Discover cards show static catalog chip copy, not the latest scored `evaluation_runs` row, so card App success can diverge from Detail overall status.
3. Authentication `PASS` when `authRequired=false` means “no credentials required for this check,” not proof of a secured workflow. The explanation text says so; a skimming reader could still misread the green PASS.

None of these were judged to create an unsupported critical claim under the current labels and suspension state.

---

## B. Evidence classification

### Categories used

| Category | Meaning in this audit |
| --- | --- |
| Sample fixture | Illustrative / simulated observation. Endpoint under `api.sample-data.test`. Does not establish a publisher works. |
| Recorded evidence | Stored `evaluation_runs` row whose meaning depends on observation fields and provenance notes. |
| Live publisher verification | Actual authorized test against a real publisher, presented as current verification. **Not claimed as active** for any public catalog row in this local DB. |

### B1. Sample observation fixtures (source of truth in repo)

Source file: `web/src/data/sample-evaluation-observations.ts`  
Rule applied: `evaluateFromObservation` in `web/src/lib/evaluation/evaluate.ts` with `EVALUATION_RULE_VERSION = "ae-1.0.0"` (`web/src/lib/evaluation/status.ts`).  
Proof method: ran the pure evaluator against every fixture (read-only `tsx`). Results below are measured from that run.

| Source ID | Kind | Endpoint type | Actual observation (fixture fields) | Untested / unknown dims | Evaluator overall | Display conclusion justified? |
| --- | --- | --- | --- | --- | --- | --- |
| HK-MOB-002 (10:00Z) | sample | sample (`api.sample-data.test/hk/arrivals`) | HTTP 200, JSON, `applicationOk=false`, auth required+satisfied (BYOK sample note), required params missing | coverage, freshness | **FAIL** | Yes. HTTP PASS separate from application FAIL. |
| HK-MOB-002 (11:00Z) | sample | sample | HTTP 200, JSON, app OK, auth satisfied, params present, freshness age within 1h | coverage NOT_TESTED | **PARTIAL** | Yes. Coverage untested forces rollup PARTIAL, not PASS. |
| HK-PUB-001 | sample | sample | HTTP 200, HTML body vs expected CSV, app not scored, no key, params missing | application, coverage, freshness | **FAIL** | Yes. Format FAIL + params FAIL. Auth PASS = no key required. |
| JP-PUB-014 | sample | sample | HTTP 200, app fail (appId missing), auth not satisfied, params missing | coverage, freshness | **FAIL** | Yes. |
| SG-MOB-001 | sample | sample | HTTP 200, app OK, auth satisfied, params present, coverageComplete=false | freshness NOT_TESTED | **PARTIAL** | Yes. Coverage PARTIAL drives overall PARTIAL. |
| ID-COM-023 | sample | sample | No HTTP call (`httpStatus=null`); credential not exercised; params missing | http, application, format, coverage, freshness | **FAIL** | Yes. Notes say illustrative / not a live refusal. Auth FAIL from missing credential, not a publisher 401 proof. |
| TH-CLI-006 | sample | sample | HTTP 200, body/format not scored, no key, province omitted, freshness policy without timestamp | application, format, coverage; freshness UNKNOWN | **FAIL** | Yes. Required params FAIL; freshness UNKNOWN not PASS. |
| PH-PUB-011 | sample | sample | HTTP 200, body json / expected geojson (rule allows), auth satisfied (sample note), release not pinned | application, coverage, freshness | **FAIL** | Yes. Format PASS under geojson↔json rule; overall FAIL from missing required params. |
| MY-BIZ-004 | sample | sample | No HTTP call; commercial key not used; company id missing | http, application, format, coverage, freshness | **FAIL** | Yes. Same pattern as ID-COM-023. |

Local PGlite inventory (read-only SELECT): 8 sample sources, 9 sample `evaluation_runs`, matching the fixture list (HK-MOB-002 has two runs).

### B2. Curated recorded evidence (local PGlite only)

Five curated sources exist in the audited local database. All are **suspended** and **unpublished**. Suspend IDs match O1 Shape B (`web/scripts/suspend-hk-first-slice.ts`).

| Source ID | Kind | Endpoint type | Actual observation (stored run notes) | Untested / unknown | Overall | Display justified under suspension? |
| --- | --- | --- | --- | --- | --- | --- |
| HK-MTR-NEXTTRAIN | curated | real publisher (`rt.data.gov.hk` … `getSchedule.php`) | Stored run notes local GET 2026-11-13; HTTP 200; app PASS; format json PASS; auth “No key”; params PASS; freshness PASS (~0h ≤ 24h) | coverage UNKNOWN | **PARTIAL** | Yes as **recorded evidence**, not as current Verified. Discover hides unpublished/suspended. Detail uses suspension copy. |
| HK-CTB-COMPANY | curated | real publisher (Citybus company JSON) | Local GET note; HTTP/app/format/auth/params PASS | coverage UNKNOWN; freshness NOT_TESTED | **PARTIAL** | Same. |
| HK-CSD-115-01011 | curated | real publisher (Censtatd `get.php`) | Local GET note; HTTP/app/format/auth/params PASS | coverage UNKNOWN; freshness NOT_TESTED | **PARTIAL** | Same. |
| HK-TD-TRAFFIC-CSV | curated | real publisher (static CSV) | Local GET note; HTTP/app/format csv/auth/params PASS | coverage UNKNOWN; freshness NOT_TESTED | **PARTIAL** | Same. |
| HK-HA-AE-ATTND | curated | real publisher (HA A&E JSON) | Local GET note; HTTP/app/format/auth/params PASS | coverage UNKNOWN; freshness NOT_TESTED | **PARTIAL** | Same. |

Each has a `verification_checks` row with `result=complete`, docs/licence URL snapshots, and a `freshUntil` in the future relative to 2026-11-14. Trust derivation can still compute VERIFIED from those rows, but `publicLabel` / Discover visibility suppress Verified while suspended (`web/src/lib/catalog.ts`). This audit did **not** re-call those publisher endpoints.

### B3. Live publisher verification (category 3)

**None active on the public Discover path** in the audited local catalog.

- Sample endpoints are fictional (`api.sample-data.test`).
- Curated real-URL runs are **recorded** past local observations, currently under suspension, with NON_GUARANTEE copy on VerificationPanel when Verified/STALE would otherwise show.
- Presence of HTTP 200 or dimension PASS in storage is **not** treated here as a live guarantee.

---

## C. Findings

### Confirmed correct

1. **HTTP ≠ application.** `httpDimension` PASS explanation states transport is not application success (`evaluate.ts` ~L25–30). `explainEvaluation` prefixes overall with the same rule (`explain.ts` ~L46–48). Measured on fixtures (e.g. HK-MOB-002 first run HTTP PASS + application FAIL → overall FAIL).
2. **Sample endpoints are not real publishers.** All sample fixture `targetUrl` values use `https://api.sample-data.test/...`. Detail EvaluationPanel renders that target.
3. **Sample labelling on Detail.** `evaluationSectionTitle("sample")` returns `Access Evaluation · sample fixture` (`decision-profile.ts` ~L174–176). Detail notice states sample evidence does not prove a live publisher (`sources/[id]/page.tsx` ~L61–66).
4. **Freshness / coverage honesty in the rule.** Missing freshness fields → NOT_TESTED. Policy without timestamp → UNKNOWN (TH-CLI-006 measured). Coverage null → NOT_TESTED. Coverage note without completeness → UNKNOWN (curated runs).
5. **Commercial samples do not fake a live refusal.** ID-COM-023 and MY-BIZ-004 use `httpStatus=null` and notes that credentials were not exercised.
6. **O1 Shape B still holds in local DB.** Five HK curated IDs are suspended and unpublished. Discover public entry rules exclude them (`isPublicCatalogEntry`).
7. **Sample card chips intentionally non-ledger.** `ledgerAppSuccessChip` / related helpers return catalog strings for `recordKind === "sample"` (`catalog.ts` ~L156–187). That avoids painting sample cards with a false “ledger scored” story.

### Limitations / unknowns

1. This audit did **not** re-probe any real publisher. Curated “local GET 2026-11-13” notes are trusted as stored provenance only.
2. Curated sealed observation JSON artifacts were not re-opened from disk in this pass. Integrity of attestation digests was accepted as Increment 4 prior work (D-026), not re-proven here.
3. Sample Discover chips can describe a failure mode while Detail shows a later PARTIAL success run (HK-MOB-002). Both are sample-labelled; they are not the same evidence row.
4. Auth PASS for open endpoints is a product convention, not a negative test that auth was attempted and rejected.

### Evidence-to-claim mismatches

| Severity | Finding | Location | Notes |
| --- | --- | --- | --- |
| Condition (wording) | VerificationPanel heading says `Access Evaluation · evidence-backed` for all non-sample detail, including suspended curated rows | `web/src/components/VerificationPanel.tsx` ~L56 | Body copy correctly handles suspension and NON_GUARANTEE. Heading is stronger than EvaluationPanel’s `recorded evidence` title and can skim as stronger than “recorded local BYOK observation.” Deferred wording from prior work; not expanded here. |
| Condition (surface divergence) | Sample card App success text is static catalog copy; Detail overall comes from latest scored run | `catalog.ts` ledger*Chip sample branch; `sample-sources.ts` eval* fields; EvaluationPanel | Example measured: HK-MOB-002 card emphasizes fail-without-params; latest run is PARTIAL with application PASS. Misleading only if a user treats card chips as the same object as Detail overall. Both remain sample-labelled. |
| Not a mismatch (rule semantics) | Authentication PASS when no credential used | `evaluate.ts` `authDimension` ~L104–109 | Means “no credentials required,” with explicit explanation. Risk is skim interpretation, not a false FAIL/PASS against observation fields. |

No mismatch was found where a sample fixture is labelled Verified, or where overall PASS is issued while a FAIL dimension exists under `ae-1.0.0` rollup.

### Potential future improvements

(Do not implement in this audit.)

1. Align VerificationPanel heading with `evaluationSectionTitle` / “recorded evidence” language.
2. Optionally mark sample card chips as “catalog label” vs “scored run,” or drive cards from the same latest sample run (product decision required).
3. Consider renaming auth PASS for `authRequired=false` to a clearer observed string in UI (e.g. keep PASS but lead with “No credentials required”).
4. When Experiment 1 or evidence-quality work resumes, decide whether card vs Detail sample divergence needs a test.

---

## D. Risk assessment

| Risk question | Assessment |
| --- | --- |
| Could a user believe a sample publisher is real? | **Low under current Detail labels.** Sample notice + `sample fixture` title + `api.sample-data.test` target. Residual skim risk on PASS chips if labels are ignored. |
| Could a user believe a publisher is live-verified today? | **Low on Discover.** Suspended curated sources are not public list entries. Detail suspension notice denies current Verified presentation. Residual risk if someone deep-links a suspended detail and over-reads stored PASS dims or the `evidence-backed` heading. |
| Could HTTP success be read as application success? | **Mitigated in scored UI.** Separate dimensions + explicit explanations. Catalog knownFailure for HK-MOB-002 also warns against assuming HTTP 200 means usable data. |
| Could Authentication PASS prove a secured publisher workflow? | **Partial skim risk.** For open endpoints PASS means no key required. For sample BYOK notes, authSatisfied is simulated fixture text, not a live key exchange. |
| Could freshness or coverage be thought measured when not? | **Mitigated in scored runs.** NOT_TESTED / UNKNOWN appear in dimensions and Unknown-or-untested lists. Catalog freshness lines on samples remain illustrative labels. |

---

## E. Recommended next action

**Stop.** No remediation is required to correct an unsupported critical evidence claim under the current Phase 1 labels and O1 suspension.

If the owner later wants a smallest wording fix only, align `VerificationPanel`’s `evidence-backed` heading with recorded-evidence language. That is optional polish, not an integrity FAIL fix.

Do **not** restore the five suspended HK curated sources as part of evidence-quality cleanup. Do **not** re-probe publishers without a separate authorized workflow.

---

## Completion report

### Skill actually read and applied

- Read and applied **Prove It Works** (`principle-prove-it-works`).
- Applied by evaluating fixtures through `evaluateFromObservation`, reading stored curated `evaluation_runs` / `verification_checks` via read-only SELECT, and citing concrete file locations rather than inferring from docs alone.

### Files inspected

- `AGENTS.md`
- `docs/product/decision-log.md` (D-011, D-014, D-026, D-028)
- `docs/product/project-status.md` (O1 suspension note)
- `web/src/lib/evaluation/{contract,evaluate,explain,status}.ts`
- `web/src/data/sample-evaluation-observations.ts`
- `web/src/data/sample-sources.ts` (partial)
- `web/src/lib/catalog.ts`
- `web/src/lib/decision-profile.ts`
- `web/src/components/EvaluationPanel.tsx`
- `web/src/components/VerificationPanel.tsx`
- `web/src/app/sources/[id]/page.tsx`
- `web/src/db/setup.ts`
- `web/drizzle/0001_evaluation_runs.sql`
- `web/scripts/suspend-hk-first-slice.ts`
- Related Increment 4 / O1 review pointers

### Records audited

- 9 sample observation fixtures (8 source IDs; HK-MOB-002 ×2)
- 5 curated evaluation runs + 5 verification checks in local PGlite
- Mapping through rule `ae-1.0.0` and Detail/Discover presentation paths

### Findings and verdict

- Verdict: **PASS WITH CONDITIONS**
- Conditions listed in §A and §C
- No FAIL-level unsupported critical claim found

### Report path

`docs/superpowers/reviews/2026-11-14-source-evidence-quality-audit.md`

### Commands run (all read-only)

1. `git status` / `git log` / ahead-count (verify baseline)
2. `npx tsx` evaluating all `SAMPLE_EVALUATION_OBSERVATIONS` through `evaluateFromObservation`
3. Temporary read-only PGlite SELECT for sources, evaluation_runs, verification_checks (temp script deleted; no INSERT/UPDATE/DELETE/migrate)

### Git state

| | Before | After |
| --- | --- | --- |
| HEAD | `83c57b2` | `83c57b2` (unchanged) |
| Ahead of origin/main | 3 | 3 |
| Dirty | `AGENTS.md`, `web/src/app/globals.css` | Same + this new report file |

### Confirmation

No application code, fixtures, schema, database rows, external publisher calls, credentials, commits, amends, pushes, merges, or PRs were performed for remediation. Suspended HK sources were not restored. Experiment 1 was not started. Staging/cloud was not provisioned.

**Stopped after this report. Awaiting owner direction before any remediation.**
