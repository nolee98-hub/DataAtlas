# Source Profile Readiness Review — HK-DPO-CARPARK-VACANCY

**Date:** 2026-11-15  
**Kind:** Schema readiness against official documents only  
**Inputs:** [2026-11-15-official-docs-hk-dpo-carpark-vacancy.md](./2026-11-15-official-docs-hk-dpo-carpark-vacancy.md), `web/src/lib/types.ts` `SourceRecordSchema`, `web/src/db/schema.ts`, `web/src/lib/evaluation/contract.ts`  
**Not:** A publisher probe. Not an ingest. Not a schema change. Not Experiment 1.

**Working candidate id:** `HK-DPO-CARPARK-VACANCY` (research label only)

---

## Verdict

**READY WITH CONDITIONS** for a Phase 1 curated profile written in the existing free-text fields.

The current schema can hold one documented endpoint sample, no-key auth, DATA.GOV.HK licence URL and notes, a coverage note that stays UNKNOWN, and a freshness label that cites the portal Real-Time claim without claiming a live check.

It cannot hold a structured optional-parameter catalog, a second docs URL for Spec 1.2, a docs version/date field, rate-limit rows, or a first-class list of unknowns. Those must stay in prose notes or in this research file until a separate schema decision.

Do not expand the schema before an owner-authorized probe. Prose is enough for a faithful first profile.

---

## Field-by-field readiness

| Need from official docs | Existing schema home | Faithful? | Condition |
| --- | --- | --- | --- |
| Base endpoint `GET https://api.data.gov.hk/v1/carpark-info-vacancy` | `endpointSample`, observation `targetUrl` | Yes, with one sample | Put the base URL or one example URL in `endpointSample`. Later runs store the exact `targetUrl`. Dual modes (`info` / `vacancy`) are not two structured endpoints. |
| Optional query params (`data`, `vehicleTypes`, `carparkIds`, `extent`, `lang`) | `evalRequiredParams` (text), `howToStart` / `connectionGuide` (text), observation `requestParams` | Partial | Spec says all params are optional. There is no structured optional-param table. List names and enums in `evalRequiredParams` and `howToStart`. For a later observation, set `requiredParamsPresent: true` with a note that no params are required, or leave the dimension NOT_TESTED if no call is made. Do not invent required params. |
| Auth = none | `auth`, `access` (`Open`), observation `authRequired: false` | Yes | Matches MTR-style curated rows. |
| Format JSON UTF-8 | `format`, observation `expectedFormat: "json"` | Yes | |
| Licence / attribution | `licenceUrl`, `licenceNotes`, check `licenceUrlSnapshot` / `licenceNotesSnapshot` | Yes | Point `licenceUrl` at https://data.gov.hk/en/terms-and-conditions. Put attribution and AS IS conditions in `licenceNotes`. |
| Spec version 1.2 / 2020-01-14 | No dedicated field | No as structure | Put version and date in `docsClarity` or `licenceNotes`. Prefer a single `docsUrl` to the dataset page. Link the PDF in prose. |
| Dataset page + resource page + PDF | `docsUrl` (one URL), `publisherAuthorityUrl` | Partial | One primary docs URL fits. Extra official URLs stay in description or research notes. |
| Coverage = participating operators (TD + EKEO) | `coverage` (text), observation `coverageComplete` / `coverageNote` | Yes as UNKNOWN | Set coverage prose to participating operators. Leave `coverageComplete` null until an authorized observation. Do not claim territory-wide completeness. |
| Freshness = portal Real-Time; body `lastupdate` | `freshness` (text), check `freshnessClass: "realtime"`, observation `freshnessTimestamp` / `freshnessMaxAgeHours` | Partial | Catalog `freshness` can say portal Real-Time and cite Spec `lastupdate`. Trust TTL for `realtime` is 30 days on the *check*, not publisher latency. Per-park `lastupdate` values are not a first-class multi-entity freshness model. |
| Documented HTTP codes 200/400/500/503 | No catalog field | No as structure | Put in `knownFailure` or connection guide prose if needed. |
| Rate limits / quotas | No field | No | Remain UNKNOWN in research notes. |
| Unknown list from docs unit | No `unknowns[]` field | No as structure | Keep in this research chain. Optionally summarize one line in `knownFailure` or description. |

---

## Observation contract fit (later probe only)

If the owner later authorizes a local BYOK observation, the sealed observation shape already fits a no-key JSON GET.

| Observation field | Planned docs-faithful use |
| --- | --- |
| `targetUrl` | Documented base or example URL |
| `requestParams` | Optional filters actually sent, or `{}` |
| `authRequired` | `false` |
| `expectedFormat` | `json` |
| `requiredParamsPresent` | `true` with note that none are required, or null / NOT_TESTED if the check does not assert params |
| `coverageComplete` | `null` until evidence exists |
| `coverageNote` | Participating operators / one filter set |
| `freshnessTimestamp` | Observed response time or a parsed `lastupdate` if used |
| `applicationOk` | Needs an explicit body rule before sealing. HTTP 200 alone is not enough. Spec `vacancy_type` A/B/C is a candidate rule, not yet chosen. |

This section is planning only. No probe ran.

---

## Tradeoffs

| Choice | Keeps schema | Cost |
| --- | --- | --- |
| Profile in existing free-text fields | No migration | Optional params and multi-doc links stay prose |
| Add structured `optionalParams[]` and `docsArtifacts[]` now | Better fidelity | Schema work before any probe. Violates smallest useful step for this unit. |
| Block ingest until schema expands | Avoids lossy fields | Blocks a profile the current UI already shows as text for MTR |

Recommendation: keep READY WITH CONDITIONS. Write any future profile in the existing fields. Revisit structured params only if a second source with a large optional catalog fails the same way.

---

## What this unit did not do

- No publisher probe
- No schema or UI change
- No ingest, attestation, or `requestPublish`
- No restore of suspended Hong Kong curated sources

## Confirmation

Read-only. Follows `.cursor/rules/source-collection.mdc` separation of collection and verification.
