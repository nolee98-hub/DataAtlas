# Integration architecture — paper only

**Filed:** 2026-11-11  
**Track:** D-023 Track 02  
**Status:** Research design. **Not** Phase 1 approval. **Not** a schema to implement. No database, API server, or MCP was built.

Inputs: [metadata-and-source-registry-assessment.md](./metadata-and-source-registry-assessment.md), [data-acquisition-assessment.md](./data-acquisition-assessment.md), [coverage-sample-results.md](./coverage-sample-results.md).

## Purpose

Describe a general way KnowTheShape could *point at* Hong Kong open data of different types, while the caller uses the original source (BYOK). This paper exists so Track 02 has a written answer. It does not authorise coding.

## Non-goals

- Proxying or reselling API calls  
- Fetching data in order to serve it on the user’s behalf  
- Unified billing or payment (D-010)  
- Mirroring the catalogue into a warehouse by default (Model D stays closed)  
- One rigid table that pretends a census series is a road-speed feed  

## Shared metadata header

Every resource record carries the same header. Empty is allowed; inventing values is not.

| Field | Meaning |
|---|---|
| `source_id` / `dataset_id` / `resource_id` | Stable ids (e.g. CKAN package + resource URL hash) |
| `dataset_name` / `description` / `publisher` | Identity |
| `domain` / `category` / `tags` / `language` | Navigation aids, not proof of fitness |
| `official_source_url` / `documentation_url` / `resource_url` | Where a person verifies |
| `access_method` | One of: `statistical_table`, `file`, `realtime_feed`, `geospatial_service` |
| `resource_format` | As observed (CSV, JSON, XML, XLSX, RSS, WFS, …) |
| `authentication_required` / `authentication_type` | Observed; default false on the samples tested |
| `licence` / `reuse_conditions` / `commercial_use_allowed` / `attribution_required` | From a **read** terms page, or `unresolved` |
| `licence_review_status` | `not_opened` \| `allowed_with_conditions` \| `restricted` \| `ambiguous_after_reading` |
| `verification_status` | Ladder ending at most at LICENCE_REVIEWED until a real product gate says otherwise |
| `last_verified_at` / `last_successful_access_at` | Dates of actual tests |
| `known_limitations` | Free text; required when geography or parameters bite |

Acquisition default: **Model A** (store the header and links) plus **Model B** (caller hits `resource_url`). **Model C** only after structure is verified for a named workflow. **Model D** not justified.

## Typed access block

Exactly one block per resource, selected by `access_method`.

### 1. Statistical tables

| Extra fields | Example |
|---|---|
| `table_id`, `api_base`, `required_params`, `freq`, `period_field`, `geo_code_field`, `value_field` | C&SD `get.php` |

**Worked example — DL-01 / population**

- Header: publisher Census and Statistics Department; resource `https://www.censtatd.gov.hk/api/get.php?id=170-05015&lang=en&full_series=1`
- Block: `table_id=170-05015`; required `full_series=1` and a normal `Accept: application/json`; fields `DC`, `DCDesc`, `period`, `figure`
- Limitation: Wan Chai / Eastern boundary break from 2016 (table note)
- BYOK path: caller GETs the URL; KnowTheShape does not cache the series

### 2. Files

| Extra fields | Example |
|---|---|
| `file_url`, `encoding`, `header_row`, `vintage_note`, `geo_columns` | CSV / XLS / XLSX |

**Worked example — DL-03 / RVD stock by district**

- Resource `https://www.rvd.gov.hk/datagovhk/Private_Dom_Stock_by_District_Eng.csv`
- Content and header retrieved 2026-11-11
- Limitation: “District” labels must still be checked against District Council codes before any join
- BYOK path: caller downloads the file from RVD

**Worked example — HT-01 / detector locations**

- CSV columns include `District`, `Latitude`, `Longitude`
- Limitation: a sensor district label is not a district statistic

### 3. Real-time feeds

| Extra fields | Example |
|---|---|
| `feed_url`, `poll_hint`, `required_query_params`, `observation_time_field`, `entity_id_field` | ETA / speed / RSS |

**Worked example — HT-07 / MTR schedule**

- Bare `getSchedule.php` returns JSON error `NT-301` (“Please type the line-station.”)
- With `line=AEL&sta=HOK&lang=en`, schedule arrays expose `dest`, `plat`, `time`, `ttnt`
- BYOK path: caller supplies line/station; KnowTheShape stores the parameter contract in the header, not train times

**Worked example — HT-02 / segment speeds**

- XML feed at `resource.data.one.gov.hk`
- Limitation: not a census geography; observation timestamp must be parsed before any comparison to annual tables

### 4. Geospatial services

| Extra fields | Example |
|---|---|
| `service_type` (WFS/WMS/ArcGIS/CSW), `type_name`, `crs`, `max_features`, `capabilities_url` | CSDI |

**Worked example — place-name WFS (prior study)**

- GetFeature GeoJSON, EPSG:4326, `count=1` succeeded
- Limitation: not a District Council boundary

**Worked example — DL-04 / EAC DCCA 2019 JSON**

- File boundary, not a live WFS
- Still typed as file or as geospatial **snapshot**; do not invent a live service id

**Worked example — DL-05 / CSW GetCapabilities**

- Catalogue probe succeeded
- Terms for CSDI not found this pass → `licence_review_status=not_opened` until a CSDI terms page is read

## BYOK path (mandatory)

```text
User/agent → KnowTheShape search (metadata only)
           → selects resource
           → receives resource_url + access_method block + licence class
           → calls original publisher with user’s own credentials if any
```

KnowTheShape must not become the HTTP client that re-serves upstream payloads as its own product API.

## Explicit exclusions

| Excluded | Why |
|---|---|
| Proxy / resale | D-006, D-008, D-010 |
| Serving normalised data from KnowTheShape-held copies as the product | Same; also Model D unjustified |
| MCP server implementation in this track | Paper only; MCP remains a later channel (D-009, D-014) |
| Claiming “verified live” from metadata alone | D-011; coverage results show portal URLs and 404s |

## Open risks

1. Empty CKAN `license_id` — must not render as open  
2. Parameter quirks (C&SD `full_series`, MTR line/station, batch ETA 422)  
3. Geographic unit mismatch (district vs region vs segment vs point)  
4. CSDI HTML dataset pages are not download endpoints  
5. High download volume is feed traffic (S6), not proof the architecture is needed  

## Recommendation

Keep this paper as the Track 02 deliverable. Do not implement until Experiment 1 (Track 03) is reviewed and the owner explicitly asks for specifications.
