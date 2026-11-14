# Restricted vacancy-mode probe — HK-DPO-CARPARK-VACANCY

**Date:** 2026-11-15  
**Kind:** One authorized publisher probe, plus one corrective re-fetch of the same URL  
**Owner go:** 2026-11-15 message authorizing the decision-package scope  
**Contract:** `HK-DPO-CARPARK-VACANCY.app-success.vacancy.v0`  
**Not:** Ingest. Not publish. Not an evaluator change. Not `data=info`. Not a coverage census.

---

## Request

| Item | Value |
| --- | --- |
| Method | GET |
| URL | `https://api.data.gov.hk/v1/carpark-info-vacancy?data=vacancy&vehicleTypes=privateCar&lang=en_US` |
| Auth header | none |
| Calls | 2 |

Call 1 at `2026-11-14T17:55:40.372Z` returned HTTP 200 and JSON. A local regex lost its backslashes in the shell, so every `lastupdate` was mislabeled a violation. That count is discarded.

Call 2 at `2026-11-14T17:56:09.827Z` is the judgment run. Same URL. Body inspected in process and not stored in git.

---

## HTTP

| Field | Observed |
| --- | --- |
| Status | 200 |
| Content-Type | `application/json;charset=UTF-8` |
| Bytes | 97443 |
| Dimension | Transport PASS only. Not application success. |

---

## Application (observer input)

`applicationOk` is set by this observer from contract v0. ae-1.0.0 did not parse the body.

| Check | Result |
| --- | --- |
| JSON parse | ok |
| Top-level keys | `results` only |
| `results` is array | yes, length 577 |
| Parks with no vehicle keys | 0 |
| Vehicle blocks not arrays | 0 |
| Vehicle objects inspected | 746 |
| Spec violations | 0 |
| `vacancy_type` counts | A 720, B 11, C 15 |
| `vacancy=-1` (valid no-data) | 117 |
| type C (valid closed) | 15 |
| full (`vacancy=0` on A or B) | 83 |

**Observer `applicationOk`:** `true`  
**Observer `applicationNote`:** `vacancy-mode JSON; results=577; vehicle objects match Spec 1.2 vacancy_type/vacancy/lastupdate; includes operator no-data vacancy=-1`

The `vehicleTypes=privateCar` filter still returned other vehicle keys on 115 parks (`motorCycle` 81, `LGV` 52, `HGV` 25, `coach` 8, `CV` 3, plus `privateCar` 577). Those extra objects also matched Spec field rules. This is not an application FAIL under v0. It means the filter did not limit the body to one vehicle type.

---

## Coverage

**UNKNOWN.** 577 parks are the rows in this filtered response. Spec describes participating operators. This probe does not claim all Hong Kong car parks. `coverageComplete` stays null.

---

## Freshness

**UNKNOWN as a PASS/FAIL.** Spec does not name a timezone or a max age. Ages below parse `YYYY-MM-DDTHH:MM:SS` as this machine's local time. They describe this body only.

| Stat | Hours |
| --- | --- |
| n | 746 |
| min | 0.035 |
| p50 | 0.048 |
| max | 731.4 |

The max is about 30 days. A well-formed old `lastupdate` stays application-valid. It does not earn a freshness PASS. No max-age rule was declared before the call.

---

## What this probe did not do

- No `data=info`
- No ingest, attestation, or `requestPublish`
- No change to `evaluate.ts`
- No second vehicle-type sweep
- No claim that the endpoint stays available after `2026-11-14T17:56:10.374Z`

## Confirmation

Owner authorized this scope. Two GETs happened because the first local checker was wrong. The second body is the evidence for the application judgment.
