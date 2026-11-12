# Access evaluation feasibility validation

**Filed:** 2026-11-12  
**Kind:** Bounded feasibility check under D-024. Not Experiment 1. Not Phase 1.  
**Working hypothesis (not an owner decision):** Primary **B** (Access-first Evaluation) + supporting thin **C** (Connection Guidance). Directory **A** is secondary.  
**Preserved baseline (not redone):** ST-02 C&SD `115-01011` in [product-differentiation-validation-csd-2026-11-12.md](./product-differentiation-validation-csd-2026-11-12.md). Traffic differentiation pass in [product-differentiation-validation-2026-11-12.md](./product-differentiation-validation-2026-11-12.md).  
**Governance:** Experiment 1 stays **0/10** deferred. D-014 closed. No R-004 promotion. BYOK / no key custody / no proxy. No credentials collected.

## Objective

Test whether Access-first Evaluation plus thin Connection Guidance is **technically repeatable** and **meaningfully differentiated** across multiple real publishers, not only ST-02.

## Sample of six additional cases

| ID | Source | Why selected | Patterns covered |
|---|---|---|---|
| AE-01 | MTR Next Train `getSchedule.php` (coverage HT-07) | Frozen HK sample; known parameter trap | Required JSON params; HTTP 200 application failure |
| AE-02 | C&SD WBR `download_excel=1` (coverage ST-07) | Frozen sample format miss | Declared spreadsheet vs HTML |
| AE-03 | Lands Dept CSDI geoportal page (coverage HT-13) | Catalogue points at portal, not a file | Metadata / delivery mismatch |
| AE-04 | Hospital Authority A&E attendance JSON (coverage HT-19) | Open success case for coverage/freshness checks | Coverage; freshness; reproducible open GET |
| AE-05 | Japan e-Stat `getStatsList` REST 3.0 | Outside HK; AG-20/AG-21 access texture | Auth / appId; HTTP 200 application auth failure |
| AE-06 | Singapore `datastore_search` (official guide example resource) | SEA portability; pagination | Record limits; partial-result risk; optional production key (docs only) |

**Not retested as a full case:** ST-02 (referenced only). Insurance Authority `poi.csv` HT-18 404 remains a known Track 01 miss and was spot-checked again (still 404) but is not one of the six scored rows.

**Pattern that could not be fully tested:** Authenticated success with a real key (e-Stat appId; data.gov.sg production key). Documented only. No key was obtained or used.

## Method

- Read-only GET with `User-Agent: KnowTheShape-research/1.0`.
- No RapidAPI signup. No private credentials. No proxy.
- Alternatives comparison uses the completed traffic/C&SD benchmarks as baseline. Per case: short answer only (Google / LLM / portal / directory vs what GET evaluation adds).
- Scorecard values: Verified / Partially verified / Not verified / Failed.

## Case evidence

### AE-01 — MTR Next Train (HT-07)

**Discovery:** DATA.GOV.HK package `mtr-data2-nexttrain-data` / prior coverage sample. Google finds `rt.data.gov.hk` MTR schedule quickly.  
**Endpoint:** `GET https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php`  
**Auth:** None observed.  
**Tests (2026-11-12):**

| Request | HTTP | Content-Type | Application result |
|---|---:|---|---|
| Bare URL | 200 | application/json | Fail. `errorCode=NT-301`, `Please type the line-station.` |
| `?line=AEL&sta=HOK` | 200 | application/json | Success. `status=1`, `message=successful`, `data.AEL-HOK`, `curr_time=2026-11-12 01:18:25` |

**Minimum guidance:** Require `line` and `sta`. Do not treat HTTP 200 or `resultCode` alone as success. Confirm `status=1` / schedule payload.  
**Alternatives gap:** Portal lists the URL. LLM may omit required query keys. Evaluation that records NT-301 vs successful params is not in a general directory card.

| Dimension | Score | Evidence |
|---|---|---|
| Discovery | Verified | Official URL reachable via portal / sample |
| Access clarity | Partially verified | Docs/sample imply params; bare URL error names them |
| Request correctness | Verified | Parametrised GET works |
| Application success | Verified | Bare = fail body; params = success body |
| Format integrity | Verified | JSON as stated |
| Coverage | Partially verified | One line-station pair only |
| Freshness | Verified | `curr_time` same day as test |
| Reproducibility | Verified | Open GET |
| Guidance value | Verified | Without `line`/`sta` recipe, first call fails |

### AE-02 — C&SD Excel download link (ST-07)

**Discovery:** Coverage sample ST-07; DATA.GOV.HK commerce group package.  
**Stated format:** XLSX / Excel download.  
**Test URL:** `https://www.censtatd.gov.hk/en/wbr.html?ecode=B10800152026MM10&download_excel=1`  
**Result:** HTTP 200, `Content-Type: text/html`, title `WBR`, HTML shell (LEN 4212). **Not a spreadsheet.**  
**Auth:** None.  
**Guidance:** Do not trust CKAN/format labels. GET and check Content-Type / magic bytes. Prefer `get.php` JSON tables when the publisher offers them.  
**Alternatives gap:** Portal metadata can say Excel. Only an access evaluation catches HTML.

| Dimension | Score | Evidence |
|---|---|---|
| Discovery | Verified | Sample / portal |
| Access clarity | Failed | Label implies file download |
| Request correctness | Failed | Documented-style download URL does not yield Excel |
| Application success | Failed | HTML app shell |
| Format integrity | Failed | Declared spreadsheet vs `text/html` |
| Coverage | Not verified | No table payload |
| Freshness | Not verified | No data period in body |
| Reproducibility | Verified | Failure reproduces |
| Guidance value | Verified | “Verify Content-Type” reduces false start |

### AE-03 — CSDI geoportal HTML (HT-13)

**Discovery:** DATA.GOV.HK Lands package points at CSDI portal.  
**URL:** `https://portal.csdi.gov.hk/geoportal/?datasetId=landsd_rcd_1637715982550_8022`  
**Result:** HTTP 200, `text/html;charset=UTF-8`, title Common Spatial Data Infrastructure Portal. Not a data file.  
**Guidance:** Treat geoportal links as discovery UI. Require a machine-readable resource URL (WFS/file/API) before “usable.”  
**Alternatives gap:** Google/portal discovery succeeds. Usability evaluation fails without a second hop.

| Dimension | Score | Evidence |
|---|---|---|
| Discovery | Verified | Catalogue + portal |
| Access clarity | Failed | No downloadable/API resource in this GET |
| Request correctness | Failed | For “get the dataset file” job |
| Application success | Failed | HTML portal only |
| Format integrity | Failed | Expected spatial/data resource; got HTML |
| Coverage | Not verified | — |
| Freshness | Not verified | — |
| Reproducibility | Verified | — |
| Guidance value | Verified | Separate “portal page” vs “resource URL” |

### AE-04 — Hospital Authority A&E JSON (HT-19)

**Discovery:** DATA.GOV.HK / HA open data; coverage HT-19.  
**URL:** `https://www.ha.org.hk/opendata/ae-attnd-en.json`  
**Result:** HTTP 200, `application/json`, 455 records. Fields include `Financial Year`, `Cluster`, `Hospital`, `AE Attendances`. Years **2008-09 … 2025-26**.  
**Auth:** None.  
**Guidance:** Open GET. Confirm array length and max `Financial Year` against product need (annual attendance ≠ live ED wait).  
**Alternatives gap:** Discovery easy. Structured freshness/coverage fields still help product fit (annual series vs realtime expectation).

| Dimension | Score | Evidence |
|---|---|---|
| Discovery | Verified | — |
| Access clarity | Verified | Open URL |
| Request correctness | Verified | — |
| Application success | Verified | JSON array of attendance rows |
| Format integrity | Verified | JSON |
| Coverage | Verified | HK hospital clusters in payload |
| Freshness | Verified | Latest year `2025-26` on 2026-11-12 |
| Reproducibility | Verified | — |
| Guidance value | Partially verified | Thin note on annual vs live semantics |

### AE-05 — Japan e-Stat getStatsList (auth)

**Discovery:** Official e-Stat API docs / AG-20 texture; PDF API spec 3.0.  
**Endpoint:** `GET https://api.e-stat.go.jp/rest/3.0/app/json/getStatsList`  
**Auth:** **Required `appId`** (registration). No appId used in this pass.  
**Tests:**

| Request | HTTP | Application result |
|---|---:|---|
| `appId=` empty + `searchWord=人口` + `limit=1` | 200 | `RESULT.STATUS=100`, `ERROR_MSG=認証に失敗しました。アプリケーションIDを確認して下さい。` |
| Missing `appId` + `searchWord=population` | 200 | Same STATUS 100 auth failure |

**Not verified:** Successful authenticated call.  
**Guidance (BYOK):** Register at e-Stat → issue appId → pass `appId` on every call → treat STATUS 100 as fail even when HTTP 200 → do not paste appId into KnowTheShape.  
**Pagination note (docs, not live-success tested):** Spec allows `limit` / `startPosition`; large pulls need paging. Untested without appId.  
**Alternatives gap:** Google finds e-Stat. LLM may invent working calls without appId. Directory listings rarely show “HTTP 200 + STATUS 100 means auth fail.”

| Dimension | Score | Evidence |
|---|---|---|
| Discovery | Verified | Official API host/docs |
| Access clarity | Partially verified | Docs require appId; registration path not walked end-to-end |
| Request correctness | Not verified | No valid appId test |
| Application success | Failed (unauthenticated) | STATUS 100 |
| Format integrity | Verified | JSON error envelope |
| Coverage | Not verified | — |
| Freshness | Not verified | — |
| Reproducibility | Partially verified | Failure reproduces; success needs user key |
| Guidance value | Verified | Auth + HTTP≠app-success |

### AE-06 — Singapore datastore_search (pagination)

**Discovery:** Official guide example dataset `d_8b84c4ee58e3cfc0ece0d773c8ca6abc` ([guide.data.gov.sg](https://guide.data.gov.sg/developer-guide/dataset-apis/search-and-filter-within-dataset)).  
**Endpoint:** `GET https://data.gov.sg/api/action/datastore_search`  
**Auth:** None required for this test. Docs recommend production key for higher limits (not obtained).  
**Tests:**

| Request | HTTP | Result |
|---|---:|---|
| `resource_id=…&limit=5` | 200 | `success=true`, 5 records, `total=244426`, `_links.next` with `offset=5` |
| `limit=5&offset=5` | 200 | Next page JSON |
| Default (no limit) | 200 | **100** records returned of **total 244426** |

**Guidance:** Always read `result.total` vs returned length. Default page is a partial result. Loop `offset`/`limit` or use download APIs for full extract. Optional `x-api-key` for production rate limits — user-held.  
**Alternatives gap:** Portal/guide state limit default 100. Evaluation that **proves** 100 << 244426 is the differentiation for connection risk.

| Dimension | Score | Evidence |
|---|---|---|
| Discovery | Verified | Official guide + working resource_id |
| Access clarity | Verified | Open test; production key optional per docs |
| Request correctness | Verified | — |
| Application success | Verified | `success=true` |
| Format integrity | Verified | JSON |
| Coverage | Partially verified | HDB resale example dataset; national portal pattern |
| Freshness | Partially verified | Sample months in first page were `2017-01` (page order ≠ “latest first” without sort) |
| Reproducibility | Verified | Open GET |
| Guidance value | Verified | Partial-result warning |

## Cross-case comparison

| Pattern | Cases | Recurring? |
|---|---|---|
| Required parameters | AE-01, (ST-02 baseline), AE-05 appId | Yes |
| HTTP 200 + application failure | AE-01 NT-301, AE-05 STATUS 100, ST-02 Fail JSON | Yes |
| Declared format ≠ body | AE-02 Excel→HTML, AE-03 portal HTML | Yes |
| Auth required / BYOK | AE-05; AE-06 optional production key | Yes (auth tested only as failure) |
| Pagination / partial results | AE-06 | Yes (one SEA case) |
| Coverage / freshness from payload | AE-04 years; AE-01 timestamps; AE-06 total vs page | Yes |

**Google / LLM / portal / directory (short):**  
Discovery of these official sources was generally easy via Google + publisher portals (same conclusion as traffic and ST-02 passes). APIs.io / RapidAPI were not re-benchmarked per case; prior passes already showed weak TD/C&SD coverage. **What evaluation adds** is application-success checks, Content-Type checks, auth-failure envelopes, and total-vs-page counts.

## Repeatability

1. **Recurring uncertainties:** HTTP status ≠ success; metadata format lies; portal HTML as “resource”; missing required params; auth IDs; default page ≠ full corpus.  
2. **Automatable checks:** Status code; Content-Type; JSON path success/fail flags (`status`, `header.status`, `RESULT.STATUS`, `success`); presence of required query keys; `total` vs `records.length`; simple freshness field max when schema known.  
3. **Needs human interpretation:** Whether annual HA series meets a “live ED” product need; which CSDI download behind the portal is the right one; licence prose; whether STATUS messages are fatal.  
4. **Needs publisher docs:** Param names (`line`/`sta`, `full_series`, `appId`, `resource_id`); registration URLs.  
5. **Needs authenticated user-side testing:** e-Stat success; SG production rate limits with key.  
6. **Reusable evaluation record:** Yes. Same dimensions above fit all six + ST-02.  
7. **Guidance without custody/proxy:** Yes. Copy-command / documented params / “run locally; confirm success field.” KnowTheShape never holds keys in this design.

**One-off vs pattern:** HT-18 404 is a dead link instance. NT-301 / Fail JSON / STATUS 100 / HTML-for-file / partial page are **generalisable evaluation capabilities**.

## Feasibility conclusions

| Dimension | Conclusion | Why |
|---|---|---|
| **Technical feasibility** | **Supported by current evidence** | Six additional cases + ST-02 show a repeatable inspect→GET→score→guide loop on open or auth-fail paths. |
| **Differentiation feasibility** | **Partially supported** | Beyond Google/LLM/portals for *application success*, *format integrity*, and *partial-result* risks. Not differentiated on raw discovery for these official sources. Unproven with real users (Experiment 1 still 0/10). |
| **Operational feasibility** | **Partially supported** | Automated probes can catch many failures. Human review still needed for semantics, licences, CSDI second hops, and authenticated success. Playbooks expire when publishers change params. Do not claim continuous “verified live” without re-GET dates (D-011). |

**Commercial demand / WTP:** Not claimed.

## Product implications (recommendation only)

- Keep **B + thin C** as the working differentiation hypothesis.  
- Do **not** elevate general directory **A** based on this pass.  
- Encode evaluation records with: endpoint, required params, auth class, last GET date, HTTP status, content-type, application success field, format check, coverage/freshness evidence, known failure modes, BYOK start link.  
- Automate probe packs for open endpoints; mark auth-required rows `Not verified` until the user runs BYOK locally.  
- Still required before Phase 1: Experiment 1 (or equivalent behavioural proof) that builders use these fields; owner review under D-014. This feasibility pass **does not** open scaffolding.

## Limitations and confidence

| Item | Confidence |
|---|---|
| Open-endpoint failure/success observations | High |
| e-Stat / SG guide accuracy for auth and defaults | High for cited docs; success-with-key untested |
| Portability beyond HK+JP+SG | Low–medium (only one non-HK SEA case) |
| User preference for KnowTheShape records | Unknown |
| Exhaustive APIs.io/RapidAPI per-case audit | Not done this pass |

## Stop

Six additional cases evaluated. Report complete. Cross-document updates: `competitor-benchmark.md`, `README.md`, `hypothesis-evidence-matrix.md`. No further research round and no development started under this assignment.
