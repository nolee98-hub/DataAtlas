# Evidence Review — HK-DPO-CARPARK-VACANCY vacancy probe

**Date:** 2026-11-15  
**Kind:** Read-only evidence review  
**Subject:** [2026-11-15-probe-hk-dpo-carpark-vacancy.md](./2026-11-15-probe-hk-dpo-carpark-vacancy.md)  
**Not:** A second probe. Not ingest. Not publish. Not Trust derivation.

---

## Verdict

**PASS WITH CONDITIONS.**

The judgment-run counts in the probe report are internally consistent. `applicationOk=true` remains an observer claim under contract v0. Local PGlite has no carpark / DPO source, run, check, or attestation. The main conditions are missing response digest / retained body, and the **731.4 hour max age must not be read as an SLA**.

---

## 1. Raw numbers and how they were made

Judgment run only. Call 1 is discarded by the probe report itself.

| Claim | Check | Result |
| --- | --- | --- |
| `vacancy_type` A+B+C = 720+11+15 | Sum equals vehicle objects | 746 = 746. Pass. |
| Vehicle key counts | 577+81+25+52+3+8 | 746. Pass. |
| `results` length 577 | Same as `privateCar` object count | Pass for this filtered call. |
| Parks with vehicle keys 577, id-only 0 | Matches `results` | Pass. |
| Spec violations 0 | Stated for judgment run after regex fix | Accepted as reported. Body not retained, so this review cannot re-count without a new GET. |
| HTTP 200, 97443 bytes, JSON content-type | Stated for judgment run | Accepted as reported. |
| Two calls | Call 1 `17:55:40.372Z`, call 2 `17:56:09.827Z` | Documented. Same URL. |

**Calculation method (from the probe script behaviour described in the report).** One GET. Parse JSON. Require `results` array. For each park, walk vehicle keys. Require arrays. For each vehicle object, check `vacancy_type` ∈ {A,B,C}, `vacancy` by type rules, `lastupdate` against `YYYY-MM-DD HH:MM:SS`. Count types and special values. Age = `observedAt - Date.parse(lastupdate with T inserted)` in local time, in hours.

This review did **not** call the publisher again. Re-adding the object counts above does not need a new GET. Re-proving violationCount=0 would.

---

## 2. applicationOk ownership

| Question | Answer |
| --- | --- |
| Who set `applicationOk=true`? | The probe observer, citing contract v0. |
| Did ae-1.0.0 invent it? | No. The report says evaluate did not parse the body. Measured earlier, `applicationDimension` only maps the supplied boolean. |
| Is the note consistent with PASS? | Yes. It states vacancy-mode JSON, results=577, Spec field match, and includes `vacancy=-1`. |

Condition. Without a retained body or digest, a later reader must trust the observer’s field walk. That is allowed for a research probe. It is not a sealed observation.

---

## 3. Time, parameters, digest / provenance

| Item | Present? | Note |
| --- | --- | --- |
| Request method | Yes | GET |
| Full request URL with params | Yes | `data=vacancy&vehicleTypes=privateCar&lang=en_US` |
| Auth header | Yes | none |
| Judgment `started` / `observedAt` | Yes | `2026-11-14T17:56:09.827Z` / `2026-11-14T17:56:10.374Z` (from probe narrative) |
| HTTP status / content-type / bytes | Yes | 200 / application/json;charset=UTF-8 / 97443 |
| Response body retained | No | Explicitly not stored in git |
| Response content digest (sha256) | No | Gap |
| Sealed observation id | No | Expected. No seal authorized |
| Evaluation run id | No | Expected. No ingest |

**Provenance completeness.** Enough for a research probe record. Not enough for a sealed attestation or Trust ledger row.

---

## 4. The 731.4 hour figure

**Do not treat 731.4 hours as a publisher SLA, freshness PASS, or KnowTheShape Trust TTL.**

| Fact | Value |
| --- | --- |
| What it is | Max of 746 local-time age estimates for well-formed `lastupdate` values in that one body |
| Formula | `(observedAt - Date.parse('YYYY-MM-DDTHH:MM:SS')) / 3600000` |
| Timezone | This machine’s local zone. Spec 1.2 does not name a timezone |
| Declared max-age rule before the call | None |
| Freshness verdict in the probe | UNKNOWN |
| Application effect of an old but valid `lastupdate` | Still valid under v0 |

min ≈ 0.035 h and p50 ≈ 0.048 h only describe the same local-parse sample. They also are not an SLA.

---

## 5. No accidental catalog / Trust write

Measured against local PGlite at review time:

| Query | Count |
| --- | --- |
| Sources matching CARPARK / DPO / `HK-DPO-CARPARK-VACANCY` | 0 |
| Evaluation runs for those ids or `carpark-info-vacancy` URLs | 0 |
| Verification checks for those ids | 0 |
| Observation attestations for those ids | 0 |

No accidental ingest, Trust update, or public-catalog publish for this candidate was found in the local database.

Git note. Research markdown for this probe already sits in commit `af923db` on local `main`. That is documentation only. It is not a catalog row.

---

## Conditions before any later ingest

1. Keep `applicationOk` as an observer field when sealing.
2. Store a response digest, or a sealed payload, before claiming attestation integrity.
3. Keep freshness UNKNOWN unless a timezone and max-age rule are chosen first.
4. Do not promote 577 parks to territory-wide coverage.
5. Owner must separately authorize ingest / publish. This review does not.

---

## What this unit did not do

- No new publisher GET
- No ingest, seal, or publish
- No evaluator change

## Confirmation

Read-only. Numbers re-added where possible. Catalog side effects checked in local PGlite.
