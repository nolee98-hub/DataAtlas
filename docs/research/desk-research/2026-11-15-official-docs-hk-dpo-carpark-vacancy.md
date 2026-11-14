# Official Documentation First — HK parking vacancy (One-Stop)

**Date accessed:** 2026-11-15  
**Kind:** Read-only official-docs pinning  
**Not:** A publisher probe. Not a catalog publish. Not Experiment 1. Not reverse engineering.

**Working candidate id:** `HK-DPO-CARPARK-VACANCY` (research label only. Not ingested.)

**Selection reason:** The community index [hkgos/hong-kong-open-data `data-gov-hk.md`](https://github.com/hkgos/hong-kong-open-data/blob/master/data-gov-hk.md) lists real-time transport APIs with documentation. This source has an official dataset page, a versioned data specification PDF, a documented REST URL, and no key. It is not MTR. It is not one of the four remaining suspended curated Hong Kong rows.

---

## 1. Official entry points

| Role | URL | Notes |
| --- | --- | --- |
| Dataset page (current) | https://data.gov.hk/en-data/dataset/hk-dpo-datagovhk1-carpark-info-vacancy | Provider Digital Policy Office. Category Transportation. Update frequency Real-Time. |
| Resource page (EN) | https://data.gov.hk/en-data/dataset/hk-dpo-datagovhk1-carpark-info-vacancy/resource/01752c62-a6b6-4ddc-bf2d-25efccadc143 | Repeats HTTP GET template and query params. |
| Resource page (TC) | https://data.gov.hk/tc-data/dataset/hk-dpo-datagovhk1-carpark-info-vacancy/resource/f4c792c6-071c-4a64-888b-afeea33d5ad7 | Same endpoint. |
| Data specification | https://resource.data.one.gov.hk/opendata/carpark/Parking_Vacancy_Data_Specification.pdf | Version **1.2**, dated **14 January 2020**. |
| Licence / terms | https://data.gov.hk/en/terms-and-conditions | DATA.GOV.HK Terms of Use. |
| Upstream TD set | https://data.gov.hk/en-data/dataset/hk-td-tis_5-real-time-parking-vacancy-data | Named on the dataset page as an input. |
| Upstream EKEO set | https://data.gov.hk/en-data/dataset/hk-devb-sps-sps | Named on the dataset page as an input. |

**Catalog id drift.** The community markdown still points at `hk-ogcio-st_div_04-carpark-info-vacancy`. The live English dataset id is `hk-dpo-datagovhk1-carpark-info-vacancy`. A CKAN `package_show` call against the old id returned HTTP 404 in this session. Prefer the current DPO id.

---

## 2. Pinned access facts (from official documents only)

| Field | Documented value | Source |
| --- | --- | --- |
| Endpoint | `GET https://api.data.gov.hk/v1/carpark-info-vacancy` | Spec §2.1. Resource page. |
| Auth | No. Spec says Requires authentication **NO**. | Spec §2.1. |
| Format | JSON, UTF-8 | Spec §2.1. Dataset Format JSON. |
| Update frequency | Real-Time (portal label) | Dataset page. |
| Example (vacancy) | `https://api.data.gov.hk/v1/carpark-info-vacancy?data=vacancy&vehicleTypes=privateCar&lang=en_US` | Spec §2.1. Resource page. |
| HTTP codes | 200 success. 400 bad request. 500 internal. 503 unavailable. | Spec §2.1. |

### Query parameters (all optional)

| Param | Default / values |
| --- | --- |
| `data` | Default `info`. Also `vacancy`. |
| `vehicleTypes` | `privateCar`, `LGV`, `HGV`, `CV`, `coach`, `motorCycle` |
| `carparkIds` | Comma-separated park ids |
| `extent` | `leftLon,bottomLat,rightLon,topLat` |
| `lang` | Default `en_US`. Also `zh_TW`, `zh_CN` |

### Application shape (dictionary)

Vacancy responses use `results[]` with `park_Id` and per-vehicle objects. Fields include `vacancy_type`, `vacancy`, optional `vacancyEV` / `vacancyDIS`, and `lastupdate`. Info mode returns location, fees, hours, height limits, and related fields. Spec §3 is the data dictionary.

---

## 3. Licence (documented)

DATA.GOV.HK Terms of Use allow browse, download, distribute, reproduce, hyperlink, and print for commercial and non-commercial use free of charge, if the user complies with the Terms, identifies the source, acknowledges ownership, indemnifies the Government and Relevant Organisations, and attributes properly. Data is provided AS IS. The Government may revise or suspend data without notice.

This is a terms summary from the official page. It is not legal advice.

---

## 4. BYOK sufficiency judgment

**Docs are enough for a developer to write a first own-client GET without a key.**

A developer can open the dataset page, read Spec 1.2, pick `data=info` or `data=vacancy`, and call the documented URL from their own client. Official documents are the access method. Reverse engineering is not required.

**Docs are not enough to claim the endpoint works today.** This unit did not call `api.data.gov.hk`. A sentence in Spec 1.2 is not availability proof.

---

## 5. Unknowns and later authorized work

| Unknown | Why it matters | Later work (needs owner go) |
| --- | --- | --- |
| Live HTTP behaviour on 2026-11-15 | Spec is dated 2020. Portal says Real-Time. | Authorized local BYOK observation against the documented URL. |
| Rate limits / quotas | Spec lists 200/400/500/503. No quota table found in Spec 1.2. | Check portal help or observe only under an authorized probe. |
| Coverage of all Hong Kong car parks | Spec says participating operators. Portal consolidates TD + EKEO. | Coverage judgment after an authorized response, or from official operator lists if published. |
| Freshness of each park `lastupdate` | Spec shows a `lastupdate` field. Portal says Real-Time. | Compare `lastupdate` to wall clock in an authorized observation. |
| Application success rule | HTTP 200 alone is not application success in KnowTheShape. | Decide what body fields count as success before any sealed observation. |
| Whether to ingest / publish | Research only. | Separate owner decision. Do not restore suspended sources under this note. |

---

## 6. What this unit did not do

- No publisher probe to `https://api.data.gov.hk/v1/carpark-info-vacancy`
- No reverse engineering / traffic capture
- No catalog ingest, attestation, or `requestPublish`
- No change to the four suspended curated Hong Kong sources
- No Experiment 1 recruitment

## Confirmation

Follows `.cursor/rules/source-collection.mdc`. Official documents first. Collection separate from verification.
