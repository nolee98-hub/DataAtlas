# Contract Consistency Review — HK-DPO-CARPARK-VACANCY.app-success.vacancy.v0

**Date:** 2026-11-15  
**Kind:** Read-only consistency review  
**Inputs:** Spec 1.2 (via prior pin), [app-success contract](./2026-11-15-app-success-contract-hk-dpo-carpark-vacancy.md), `ae-1.0.0` in `web/src/lib/evaluation/evaluate.ts`  
**Not:** A probe. Not an ingest. Not owner approval to probe.

---

## Verdict

**PASS WITH CONDITIONS.**

The vacancy contract’s Spec 1.2 body rules line up with the seven ae-1.0.0 dimensions if one ownership rule stays explicit. `applicationOk` and `applicationNote` are **observation inputs**. The evaluator does not parse the carpark JSON and invent them. It only maps the supplied boolean into PASS / FAIL / NOT_TESTED.

Until that ownership sentence is hard to miss in the contract, a reader could think `evaluate.ts` auto-scores Spec fields. The contract file was updated in the same session to state ownership next to the mapping table. After that patch, the condition for probe *consideration* is met. Probe still needs a separate owner go.

---

## Who sets applicationOk

| Actor | Role |
| --- | --- |
| Observer / sealer (human or authorized script) | Applies Spec 1.2 + this contract. Sets `applicationOk` and `applicationNote` on the sealed observation. |
| `evaluateFromObservation` / ae-1.0.0 | Reads those fields. Does not open the publisher body. Does not re-check `vacancy_type`. |
| Discover UI | Shows the scored dimension strings. Does not prove the body was judged correctly. |

ae-1.0.0 application branch (measured in source):

- `applicationOk == null` → NOT_TESTED. Observed string may be `applicationNote`.
- `applicationOk == true` → PASS. Observed string is `applicationNote` or a default.
- `applicationOk == false` → FAIL. Same for the note.

There is **no** application UNKNOWN status in ae-1.0.0. Only NOT_TESTED, PASS, FAIL.

Misread to avoid. Contract lines such as `applicationOk = false` mean “the observer must set this input,” not “the evaluator computed this.”

---

## Seven dimensions vs contract

| Dimension | ae-1.0.0 behaviour | Contract alignment | Issue |
| --- | --- | --- | --- |
| HTTP | 2xx PASS with explicit “not application success.” | `http_alone_never_application_pass: true` | None. |
| Application | Maps observer boolean only. | Section 4 decision order + notes | Ownership must stay explicit. No application UNKNOWN in code. |
| Format | Compares `expectedFormat` to `bodyKind`. | Vacancy expects JSON. Non-JSON → format FAIL and contract also sets `applicationOk=false` | Overlap is allowed. Two FAILs for one bad body are consistent. |
| Authentication | `authRequired: false` → PASS. | Spec Requires authentication NO | None. |
| Required parameters | Boolean + note. Explanation text says “required parameters were supplied.” | Spec lists no required query params. Contract allows `true` with that note, or NOT_TESTED | Soft wording mismatch. Prefer NOT_TESTED, or `true` with note “no required query params per Spec 1.2.” Do not invent required params. |
| Coverage | null+note → UNKNOWN. true/false → PASS/PARTIAL. | Empty results and participating-operator limits stay coverage, not application FAIL | None. |
| Freshness | Needs timestamp + max age. | `lastupdate` structural check is application. Age is freshness | None. Do not FAIL application for a stale but well-formed `lastupdate`. |

---

## Spec 1.2 vs machine-readable blocks

| Spec claim | Contract machine block | Consistent? |
| --- | --- | --- |
| Vacancy GET JSON with `results` | `results` array required for structural PASS | Yes. |
| Vehicle placeholders optional | park without vehicle keys → row UNKNOWN, do not FAIL whole payload only for that | Yes with ae limit. Row UNKNOWN is note-only. Single `applicationOk` cannot encode per-row UNKNOWN. Overall may still be `true` if no violating vehicle object exists. |
| `vacancy_type` A/B/C mandatory on vehicle object | enum + mandatory | Yes. |
| `vacancy` meanings including -1 and type C = 0 | `never_fail_for` includes those | Yes. |
| `lastupdate` mandatory pattern | structure FAIL if missing/malformed; freshness separate | Yes. |
| Empty park list not defined as error | `results_empty_allowed` / `applicationOk` may be true | Yes. |

Residual ambiguity (accepted). Spec examples show vehicle blocks as arrays. The contract requires array shape when those keys are present. If a live payload used a bare object instead of an array, treat as structure FAIL under this contract until Spec or a new contract version says otherwise.

---

## Conditions before considering a probe

1. Contract states that `applicationOk` / `applicationNote` are observer inputs. Done in the ownership patch below the mapping table.
2. Probe plan leaves coverageComplete null unless a separate coverage claim is written.
3. Probe plan does not treat HTTP 200 as application PASS.
4. Probe plan uses vacancy-mode only (`data=vacancy`).
5. Owner still gives an explicit probe authorization. This review is not that authorization.

---

## What this unit did not do

- No publisher call
- No seal, ingest, or publish
- No change to `evaluate.ts`
- No probe approval

## Confirmation

Read-only consistency check. Probe remains blocked until the owner authorizes it in a separate message.
