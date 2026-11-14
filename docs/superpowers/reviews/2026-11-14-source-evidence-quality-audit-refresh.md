# Source Evidence Quality Audit — refresh at HEAD 643799c

**Date:** 2026-11-14 (evening refresh)  
**Mode:** Read-only evidence-integrity audit  
**Method:** Prove It Works (re-run pure evaluator on fixtures; read-only PGlite SELECT; grep UI claim strings)  
**Branch:** `main`  
**HEAD:** `643799c94ef1411081de987be041ec72e742a886`  
**Prior audit:** `docs/superpowers/reviews/2026-11-14-source-evidence-quality-audit.md` (baseline HEAD `83c57b2`)

This refresh does **not** change application code, fixtures, schema, database rows, or Git history. It does **not** restore suspended sources, re-probe publishers, or claim Experiment 1 demand proof.

Core boundary (owner-confirmed): **A sample run existing does not mean the publisher has been verified.**

---

## A. Executive verdict

**PASS WITH CONDITIONS**

The core claim model still holds at current HEAD. Sample fixtures stay labelled. HTTP and application stay separate under rule `ae-1.0.0`. No public Discover row presents a live publisher verification. The five curated Hong Kong sources remain O1 Shape B suspended and unpublished.

Relative to the morning audit at `83c57b2`:

| Prior condition | Status at `643799c` |
| --- | --- |
| VerificationPanel heading said `evidence-backed` | **Closed.** Heading uses `evaluationSectionTitle("curated")` → `Access Evaluation · recorded evidence`. Grep of `web/src` finds `evidence-backed` only in tests that assert it is absent. |
| Sample Discover chips diverge from Detail scored runs | **Still open.** Product limitation, not a critical unsupported claim while both surfaces stay sample-labelled. |
| Auth PASS when `authRequired=false` can skim as a secured workflow | **Still open.** Explanation text is correct; skim risk remains. |

Judgment for next engineering investment: **evidence credibility is standing well enough that integrity remediation is not the next build.** Residual conditions are clarity polish (chip vs ledger, auth wording), not a FAIL-level truth break. Do not treat this as H01/H02 demand proof.

---

## B. Re-measurement (2026-11-14 evening)

### B1. Sample fixtures through `evaluateFromObservation`

Command: `npx tsx` importing `SAMPLE_EVALUATION_OBSERVATIONS` and `evaluateFromObservation` under `web/`. Exit 0.

| Source ID | Observed | Overall | HTTP | App | Notes |
| --- | --- | --- | --- | --- | --- |
| HK-MOB-002 | 10:00 | FAIL | PASS | FAIL | Params FAIL; coverage/freshness NOT_TESTED |
| HK-MOB-002 | 11:00 | PARTIAL | PASS | PASS | Coverage NOT_TESTED forces PARTIAL |
| HK-PUB-001 | 10:00 | FAIL | PASS | NOT_TESTED | Format FAIL + params FAIL |
| JP-PUB-014 | 10:00 | FAIL | PASS | FAIL | Auth FAIL + params FAIL |
| SG-MOB-001 | 10:00 | PARTIAL | PASS | PASS | Coverage PARTIAL |
| ID-COM-023 | 10:00 | FAIL | NOT_TESTED | NOT_TESTED | No HTTP; auth/params FAIL; not a live refusal |
| TH-CLI-006 | 10:00 | FAIL | PASS | NOT_TESTED | Params FAIL; freshness UNKNOWN |
| PH-PUB-011 | 10:00 | FAIL | PASS | NOT_TESTED | Params FAIL; format PASS under geojson↔json |
| MY-BIZ-004 | 10:00 | FAIL | NOT_TESTED | NOT_TESTED | Same pattern as ID-COM-023 |

All nine fixture `targetUrl` values use `https://api.sample-data.test/...` (measured). No fixture rolls up to overall PASS.

### B2. Local PGlite inventory (read-only)

Kind: `pglite` under `web/.data/pglite`. Counts: 8 sample sources, 9 sample runs, 5 curated runs, 5 verification checks.

Curated sources (all `published=false`, all have `verification_suspended_at` set 2026-11-12):

| Source ID | Overall | Target host class |
| --- | --- | --- |
| HK-MTR-NEXTTRAIN | PARTIAL | real publisher URL (`rt.data.gov.hk`) |
| HK-CTB-COMPANY | PARTIAL | real publisher URL |
| HK-CSD-115-01011 | PARTIAL | real publisher URL |
| HK-TD-TRAFFIC-CSV | PARTIAL | real publisher URL |
| HK-HA-AE-ATTND | PARTIAL | real publisher URL |

Summaries still say `local GET 2026-11-13`. This refresh did **not** re-call those endpoints. Stored HTTP 200 remains recorded evidence only.

Verification checks: all five `result=complete` with `fresh_until` still in the future relative to 2026-11-14. Trust derivation can still compute VERIFIED from those rows. Discover visibility still suppresses them while suspended (`isPublicCatalogEntry` / `publicLabel`).

### B3. Live publisher verification on public Discover

**None active** in the audited local catalog. Same conclusion as the morning audit.

---

## C. Findings delta

### Confirmed correct (still)

1. HTTP ≠ application under `ae-1.0.0` (re-measured on HK-MOB-002 10:00).
2. Sample endpoints are fictional (`api.sample-data.test`).
3. Sample Detail title is `Access Evaluation · sample fixture`; sample notice denies live proof (`sources/[id]/page.tsx`).
4. Commercial samples with `httpStatus=null` do not fake a live 401.
5. O1 Shape B holds in local DB (five suspended, unpublished).
6. Sample card chips stay on static catalog copy (`ledgerAppSuccessChip` sample branch), intentionally non-ledger.

### Closed since morning audit

1. Curated VerificationPanel heading no longer says `evidence-backed`. Commit lineage includes `978f01c` wording fix. Measured at HEAD via component source and grep.

### Still open (conditions, not FAIL)

1. **Sample card vs Detail.** HK-MOB-002 card App success emphasizes fail-without-params; latest scored run is overall PARTIAL with application PASS. Both sample-labelled. Same object confusion risk as morning.
2. **Auth PASS skim.** Open endpoints score auth PASS as “no credentials required.” Correct per rule; easy to misread as a secured workflow proof.
3. **PARTIAL ambiguity.** Untested coverage (`NOT_TESTED`) and incomplete coverage (`PARTIAL`) share one overall badge. `explainEvaluation` omits `NOT_TESTED` from `whyStatus`, so the why-list may not say why a near-PASS became PARTIAL.
4. **Deep-link residual.** Suspended curated detail still allows access (`isDetailAccessible`). Suspension notice and `publicLabel` → “Verification suspended” mitigate Verified presentation. Stored PASS dims and “In window” freshness can still over-read if the notice is ignored. While suspended, `NON_GUARANTEE` is withheld, so the green PASS rows lose that accompanying sentence.
5. **Non-call scored as auth FAIL.** ID-COM-023 and MY-BIZ-004 notes say credential not exercised / not a live refusal, yet authentication status is FAIL and overall is FAIL.
6. **compareEvaluations ignores request params.** HK-MOB-002 FAIL → PARTIAL can read as the source improved when the second call simply supplied route/stop.
7. **Trust vs eval overall.** `deriveTrustStatus` does not require evaluation overall PASS. A Verified badge and an Eval overall chip can describe different runs.
8. **No publisher re-probe.** Curated local GET notes are provenance text only. Attestation digests were not re-opened in this pass.

### Evidence-to-claim mismatches

| Severity | Finding | Notes |
| --- | --- | --- |
| Closed | `evidence-backed` heading | Fixed. |
| Condition | Sample card ≠ latest run | Still true for HK-MOB-002 and related samples. |
| Condition | Auth PASS skim | Still true. |
| Condition | PARTIAL from NOT_TESTED coverage | Clarified by this refresh’s how-trace; not a false PASS. |
| None found | Sample labelled Verified, or overall PASS with a FAIL dim under rollup | Still none. |

---

## D. Risk assessment

| Risk question | Assessment at `643799c` |
| --- | --- |
| Could a user believe a sample publisher is real? | **Low** under Detail labels + fictional host. |
| Could a user believe a publisher is live-verified today? | **Low on Discover.** Residual deep-link skim on suspended detail. |
| Could HTTP success be read as application success? | **Mitigated** in scored UI. |
| Could Authentication PASS prove a secured workflow? | **Partial skim risk** (unchanged). |
| Could freshness or coverage be thought measured when not? | **Mostly mitigated.** PARTIAL-from-NOT_TESTED is the remaining clarity gap. |

---

## E. Recommended next action

**Stop on integrity remediation.** Evidence credibility stands. The next engineering investment should not be framed as fixing a broken evidence core.

Do not restore HK sources, re-probe publishers, or start a Unit C integrity rebuild as the next move.

If the owner later wants a **clarity** investment, the smallest product-facing options are sample card vs Detail alignment, auth FAIL wording for non-calls, or PARTIAL/NOT_TESTED why-text. Those are polish, not a truth FAIL fix.

Engineering progress still does **not** prove H01/H02 or willingness to pay.

### How synthesis (same evening)

Architectural walkthrough synthesized from three how explorers plus this refresh’s measurements. Stored in parent session. Verdict matches §A.

---

## Completion report

### Skill applied

- Prove It Works: re-ran evaluator; read-only PGlite queries; grepped claim strings at HEAD.
- Sequence verifiable units: treated this refresh as its own checkable unit after the morning audit and the wording fix.

### Records audited this pass

- 9 sample observation fixtures (measured)
- 5 curated evaluation runs + 5 verification checks (local PGlite)
- UI title path for curated VerificationPanel
- Absence of `evidence-backed` outside tests

### Verdict

- **PASS WITH CONDITIONS**
- Integrity stands for Phase 1 labels and suspension state
- Next investment should not be framed as fixing a broken evidence core

### Confirmation

No application code, fixtures, schema, database writes, publisher calls, credentials, commits, pushes, merges, or PRs were performed for remediation. Temp measurement scripts were deleted. Working tree left clean aside from this report file.
