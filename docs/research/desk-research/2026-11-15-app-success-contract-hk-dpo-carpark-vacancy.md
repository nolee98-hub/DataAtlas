# Application Success Contract — HK-DPO-CARPARK-VACANCY

**Date:** 2026-11-15  
**Kind:** Read-only contract design  
**Authority for body shape:** Parking Vacancy Data Specification **Version 1.2**, 14 January 2020  
**Authority for KnowTheShape scoring:** `ae-1.0.0` in `web/src/lib/evaluation/evaluate.ts`  
**Not:** A publisher probe. Not sealed. Not ingested. Not a schema change.

**Candidate id:** `HK-DPO-CARPARK-VACANCY`

---

## Binding rules already in force

These rules are not new. This contract must obey them.

1. HTTP transport success is never application success. A 2xx status may PASS the HTTP dimension and still FAIL or leave UNKNOWN the application dimension.
2. If `applicationOk` is null, application is NOT_TESTED. Do not infer PASS from HTTP alone.
3. Collection is not verification. Spec text is not proof the endpoint works today.
4. Official Spec 1.2 is the body authority. Do not invent fields.

---

## Scope

This contract covers a **vacancy-mode** BYOK GET.

Natural language. The intended check calls the documented URL with `data=vacancy`. Optional filters such as `vehicleTypes`, `carparkIds`, `extent`, or `lang` may be present. The contract does not cover `data=info` (basic car park information). Info mode needs its own contract later.

Machine-readable.

```text
contract_id: HK-DPO-CARPARK-VACANCY.app-success.vacancy.v0
mode: data=vacancy
http_method: GET
target_base: https://api.data.gov.hk/v1/carpark-info-vacancy
spec: Parking_Vacancy_Data_Specification.pdf
spec_version: "1.2"
spec_date: 2020-01-14
knowtheshape_rule: ae-1.0.0
http_alone_never_application_pass: true
```

---

## 1. Expected response structure

Natural language. A successful vacancy payload is JSON. The top level has a `results` array. Each item is one car park. Each item has a mandatory `park_Id` string. Vehicle blocks are optional objects keyed by type. Spec names `privateCar`, `LGV`, `HGV`, `CV`, `coach`, and `motorCycle`. Spec examples show each vehicle block as an array of objects. Each vehicle object that is present should carry mandatory `vacancy_type`, `vacancy`, and `lastupdate` for that vehicle slice. Optional fields include `vacancyDIS`, `vacancyEV`, `vacancyUNL`, and `category`.

Machine-readable.

```text
content_type_expected: application/json (or bodyKind=json)
root:
  results: array (required for vacancy-mode structural PASS)
results[i]:
  park_Id: string (required)
  privateCar?: array<object>
  LGV?: array<object>
  HGV?: array<object>
  CV?: array<object>
  coach?: array<object>
  motorCycle?: array<object>
vehicle_object:
  vacancy_type: "A" | "B" | "C" (required when vehicle_object present)
  vacancy: number (required when vehicle_object present)
  lastupdate: string "YYYY-MM-DD HH:MM:SS" (required when vehicle_object present)
  vacancyDIS?: number
  vacancyEV?: number
  vacancyUNL?: number
  category?: "HOURLY" | "DAILY" | "MONTHLY"
```

---

## 2. results[] data conditions

Natural language. `results` must exist and must be an array. An empty array is still a structurally valid vacancy response under this contract. Empty does not mean the publisher lied. It may mean no parks matched the optional filters, or no participating parks were returned. Empty `results` does **not** by itself make application FAIL. Coverage may stay UNKNOWN. At least one vehicle block on a park is not required for structural PASS of the root. A park with only `park_Id` and no vehicle keys is odd relative to the vacancy examples, but Spec marks vehicle placeholders as non-mandatory. Treat a park that lacks every vehicle key as application UNKNOWN for that row, not automatic FAIL, until an authorized probe shows whether live payloads do that.

Machine-readable.

```text
results_must_be_array: true
results_empty_allowed: true
results_empty => applicationOk may still be true if structure_ok
results_empty => coverageComplete = null | false with note
park_without_any_vehicle_key => row_status = UNKNOWN (do not FAIL whole payload solely for that)
```

---

## 3. Semantics of vacancy_type, vacancy, lastupdate

### vacancy_type

Natural language. Spec makes `vacancy_type` mandatory on a vehicle object.

| Value | Meaning |
| --- | --- |
| A | Availability is given as an actual count. |
| B | Availability is given without an actual count. Only full / available / no-data codes. |
| C | Car park closed for that slice. |

Machine-readable.

```text
vacancy_type.enum: [A, B, C]
vacancy_type.mandatory_on_vehicle_object: true
```

### vacancy

Natural language. Spec makes `vacancy` mandatory on a vehicle object. Meaning depends on `vacancy_type`.

| vacancy_type | vacancy value | Meaning |
| --- | --- | --- |
| A | ≥ 1 | Count of available spaces (including EV and non-EV for that vehicle type). |
| A | 0 | Full. |
| A | -1 | Operator provided no data. |
| B | 1 | Space available (no count). |
| B | 0 | Full. |
| B | -1 | Operator provided no data. |
| C | 0 | Closed. Spec says type C always returns 0. |

`-1` and closed `0` are **documented valid values**. They are not application failure by themselves.

Machine-readable.

```text
vacancy.mandatory_on_vehicle_object: true
valid:
  type_A: vacancy in { -1 } union { integers >= 0 }
  type_B: vacancy in { -1, 0, 1 }
  type_C: vacancy == 0
operator_no_data: vacancy == -1 with type A or B
closed: type_C and vacancy == 0
full: (type_A or type_B) and vacancy == 0
```

### lastupdate

Natural language. Spec makes `lastupdate` mandatory on a vehicle object. It is the last update time from the car park owner, formatted `YYYY-MM-DD HH:MM:SS`. This contract uses it as a documented field for structure and for a later freshness check. It does **not** by itself decide application PASS or FAIL. A missing or malformed `lastupdate` on an inspected vehicle object fails the structural rule for that object. An old but well-formed timestamp is still structurally valid. Freshness is a separate dimension.

Machine-readable.

```text
lastupdate.mandatory_on_vehicle_object: true
lastupdate.pattern: "YYYY-MM-DD HH:MM:SS"
lastupdate.affects_application: structure only
lastupdate.affects_freshness: separate dimension (not this contract)
```

---

## 4. HTTP 200 but body not as expected

Natural language. Keep HTTP and application separate.

| Situation | HTTP dimension | Application (`applicationOk`) | Note |
| --- | --- | --- | --- |
| 200, valid JSON, `results` array, inspected vehicle objects match Spec enums and vacancy rules | PASS | `true` (PASS) | Document which filters and how many parks were inspected. |
| 200, body not JSON | PASS | `false` (FAIL) | Format will also FAIL if `expectedFormat=json`. |
| 200, JSON without `results`, or `results` not an array | PASS | `false` (FAIL) | Vacancy-mode structure broken. |
| 200, `results` array empty | PASS | `true` (PASS) for structure | Coverage stays UNKNOWN. Do not call this publisher-down. |
| 200, vehicle object present but `vacancy_type` missing or not A/B/C | PASS | `false` (FAIL) | Spec marks type mandatory. |
| 200, vehicle object present but `vacancy` missing or outside the type rules | PASS | `false` (FAIL) | Includes type B with `2`, or type C with non-zero. |
| 200, vehicle object present but `lastupdate` missing or not parseable as the Spec pattern | PASS | `false` (FAIL) | Structure broken for that object. |
| 200, JSON error object or HTML wrapped as text with no `results` | PASS | `false` (FAIL) | Still not transport failure. |
| 200, `vacancy == -1` with type A or B | PASS | `true` (PASS) | Operator no-data is a valid Spec value. Record it in the note. Do not FAIL. |
| 200, type C and vacancy 0 | PASS | `true` (PASS) | Closed is valid. |

Machine-readable decision order.

```text
if httpStatus not in 200..299:
  application: do not claim transport success; application may be NOT_TESTED or FAIL per observer choice
else:
  if body not parseable json: applicationOk = false
  else if missing results or results not array: applicationOk = false
  else if results length == 0: applicationOk = true; note = "empty results array"
  else:
    inspect each vehicle_object that is present under any vehicle key
    if any inspected object violates mandatory fields or enum/value rules: applicationOk = false
    else: applicationOk = true
never set applicationOk = true solely because httpStatus is 200
```

Suggested `applicationNote` patterns.

```text
PASS: "vacancy-mode JSON; results={n}; vehicle objects match Spec 1.2 vacancy_type/vacancy/lastupdate"
PASS: "vacancy-mode JSON; results=0 (empty array)"
PASS: "vacancy-mode JSON; includes operator no-data vacancy=-1"
FAIL: "HTTP 200 but body not JSON"
FAIL: "HTTP 200 but results missing or not an array"
FAIL: "HTTP 200 but vacancy_type/vacancy/lastupdate violate Spec 1.2 on park_Id={id}"
```

---

## 5. UNKNOWN only — do not FAIL

Natural language. These cases lack Spec grounds for application failure, or they belong to another dimension.

| Situation | Mark | Why |
| --- | --- | --- |
| No body inspected yet | NOT_TESTED / `applicationOk = null` | KnowTheShape rule. HTTP alone is insufficient. |
| `data=info` response under this vacancy contract | UNKNOWN or out of scope | Wrong mode. Do not FAIL vacancy rules against an info payload. Write a separate info contract. |
| Whether every Hong Kong car park appears | Coverage UNKNOWN | Spec says participating operators. Not an application FAIL. |
| Whether Real-Time matches wall clock | Freshness UNKNOWN or separate PASS/FAIL | `lastupdate` age is freshness, not application success. |
| Rate limit / quota behaviour | UNKNOWN | Spec 1.2 has no quota table. |
| A park with `park_Id` and no vehicle keys | Row UNKNOWN | Spec marks vehicle placeholders optional. Do not FAIL the whole payload only for that until live evidence says otherwise. |
| Which optional filters the developer should prefer | UNKNOWN | Product preference, not Spec failure. |
| Live availability on a given calendar day before a probe | UNKNOWN | Documents are not a probe. |

Machine-readable.

```text
unknown_or_not_tested:
  - applicationOk == null
  - mode != vacancy while evaluating this contract
  - coverage of all HK parks
  - freshness of lastupdate vs now
  - rate_limits
  - park_Id-only row without vehicle keys (row-level)
never_fail_for:
  - vacancy == -1 with type A or B
  - type C with vacancy == 0
  - results.length == 0
  - httpStatus == 200 alone (cannot PASS either)
```

---

## Mapping into a future sealed observation

### Observation ownership (required reading)

`applicationOk` and `applicationNote` are **inputs on the sealed observation**. The observer applies Spec 1.2 and this contract, then writes those fields. `evaluateFromObservation` under ae-1.0.0 does **not** parse the publisher body and does **not** invent `applicationOk`. It only maps the supplied boolean:

- `null` → application NOT_TESTED
- `true` → application PASS (observed text = `applicationNote` when present)
- `false` → application FAIL

ae-1.0.0 has no application UNKNOWN status. Contract phrases such as row-level UNKNOWN or “out of scope” belong in notes or in leaving `applicationOk` null. They are not a fourth application enum value from the evaluator.

When the owner authorizes a probe, fill the existing observation fields like this.

| Field | Vacancy-contract use |
| --- | --- |
| `applicationOk` | Boolean set by the observer from section 4. Not computed by ae-1.0.0. |
| `applicationNote` | Observer note using one of the patterns above. Becomes the application dimension `observed` string. |
| `expectedFormat` | `json` |
| `bodyKind` | `json` or other observed |
| `requiredParamsPresent` | Prefer null (NOT_TESTED) or `true` with note “no required query params per Spec 1.2.” Do not invent required params. |
| `coverageComplete` | Leave null unless the probe defines a coverage claim |
| `coverageNote` | Filter set and park count. Use this for empty `results` or participating-operator limits. |
| `freshnessTimestamp` | Observation time or a chosen `lastupdate` |
| `authRequired` | `false` |

Do not seal until the owner authorizes a probe and accepts this contract version.

---

## What this unit did not do

- No call to `https://api.data.gov.hk/v1/carpark-info-vacancy`
- No ingest, attestation, or publish
- No code change to `evaluate.ts`
- No `data=info` contract

## Confirmation

Read-only. Spec 1.2 for body semantics. `ae-1.0.0` for the HTTP-versus-application split.
