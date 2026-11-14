# Probe authorization package — HK-DPO-CARPARK-VACANCY

**Date:** 2026-11-15  
**Kind:** Owner decision package. Not an executed probe.  
**Prerequisites met for consideration:** Official docs pin, schema readiness READY WITH CONDITIONS, Application Success Contract v0, Consistency Review PASS WITH CONDITIONS (ownership clarified).

---

## Recommendation

**Approve a single restricted vacancy-mode publisher probe** under the exact scope below.

Do not widen the scope in the same turn. Do not treat this file as the go signal. Execution waits for an owner message that authorizes the probe run.

---

## Proposed scope (if approved)

| In | Out |
| --- | --- |
| One local BYOK `GET` with `data=vacancy` | `data=info` |
| Official endpoint `https://api.data.gov.hk/v1/carpark-info-vacancy` | Reverse engineering / traffic capture |
| Optional filters only if needed for a small sample (for example `vehicleTypes=privateCar&lang=en_US`) | Broad crawl of all parks as a coverage claim |
| Human judgment of the body against contract v0 | Changing `evaluate.ts` |
| Separate notes for HTTP, Application, Coverage, Freshness | Ingest into PGlite |
| Record only | Attestation seal / `requestPublish` |
| | Restoring other suspended HK curated sources |
| | Staging / deploy |

### Recording rules during the probe

1. HTTP. Record status and treat 2xx as transport only.
2. Application. Observer sets judgment from contract v0. `applicationOk` is an input, not an evaluator invention.
3. Coverage. Leave complete unknown unless a separate claim is written. Empty `results` is not application FAIL.
4. Freshness. Structural `lastupdate` is not the same as freshness age. Record age only if a timestamp is chosen and a max-age rule is stated.
5. Auth / required params. Prefer documenting no key and no required query params. Prefer params dimension NOT_TESTED or an explicit “none required” note.

---

## Status

| Gate | Status |
| --- | --- |
| Docs first | Done |
| Schema readiness | READY WITH CONDITIONS |
| App success contract v0 | Written |
| Consistency review | PASS WITH CONDITIONS |
| Owner probe authorization | **Given 2026-11-15.** Executed. Record: [2026-11-15-probe-hk-dpo-carpark-vacancy.md](./2026-11-15-probe-hk-dpo-carpark-vacancy.md) |
| Probe executed | Yes. Two GETs of the same URL. Judgment is the second. |

---

## Confirmation

No publisher call was made while writing this package.
