# Product differentiation validation, C&SD same-task benchmark

**Filed:** 2026-11-12 (UTC+8; HTTP timestamps on payloads are 2026-11-11 UTC)  
**Kind:** Evidence-led research under D-024. Second same-task alternatives pass. Not Experiment 1. Not Phase 1 approval.  
**Governance:** Experiment 1 remains deferred at **0/10** with original bars. D-014 stays closed. No R-004–R-007 or R-009 promotion. BYOK / no key custody / no proxy observed (no credentials collected; no RapidAPI signup; no proxy calls).  
**Pair report:** [product-differentiation-validation-2026-11-12.md](./product-differentiation-validation-2026-11-12.md) (Hong Kong road traffic speed). This file does **not** redo that pass.  
**Grounding:** Frozen coverage sample [ST-02](../hong-kong/coverage-sample-design.md) (`hk-censtatd-tablechart-115-01011`). Track 01 already scored ST-02 supply in [coverage-sample-results.md](../hong-kong/coverage-sample-results.md). Rates are not recomputed here.

## Task selection and rationale

**Task (fixed wording, subject swapped from traffic to this C&SD table):**  
Find a machine-readable Hong Kong Census and Statistics Department **vital events** statistics source a developer could integrate. Record access method, authentication, coverage/freshness evidence, documentation, integration steps, reuse terms if findable, and what is still missing.

**Why ST-02, not another table:**

- Parent instruction was one more same-task pass on a **non-transport** Hong Kong class already in the frozen coverage sample.
- ST-02 is C&SD table `115-01011` (Vital events), resource `https://www.censtatd.gov.hk/api/get.php?id=115-01011&lang=en&full_series=1`, stated format JSON.
- Coverage-sample design already required `full_series=1` on this family. That is a parameter-evaluation stress, not a discovery stress.
- It is not HT-01/HT-02 transport. It is not an invented customer job.

**Not claimed:** That a builder asked for vital-events data today. No demand signal is manufactured from the table choice.

## Test methodology

| Rule | Setting |
|---|---|
| Date | 2026-11-12 UTC+8 |
| Operator | Cursor research agent (WebSearch + HTTP GET). Not a recruited participant. |
| Time budget | Target ≤12 minutes wall time per channel for discovery-to-first-usable-URL. Extra time only for HTTP GET verification. |
| Starting query (shared) | `Hong Kong Census and Statistics Department population statistics API JSON` |
| Channels | Google-equivalent WebSearch; LLM-assisted interpretation of those results; official DATA.GOV.HK / C&SD pages; APIs.io; RapidAPI |
| Success for a channel | Original publisher URL identified; access method stated; at least one field of coverage or freshness evidenced; docs or dataspec linked if present |
| Explicit limits | No RapidAPI account signup. No API keys. No proxy. Researcher already knew ST-02 from the repo; **channel scores treat first discovery from that channel alone**, and list prior knowledge as a bias. |
| Evidence grade | Hands-on GETs = Grade A for those URLs. Search SERP synthesis = Grade A for “what the SERP returned,” not for claim truth. Product differentiation scores = researcher interpretation (not Experiment 1 behaviour). |
| User-Agent | `KnowTheShape-research/1.0` on all verification GETs |

**Decision this measurement was meant to change:** Whether the traffic-task Narrow recommendation (evaluation-first B + thin C; discovery easy for high-traffic transport) **holds** on an official statistics table API, or whether C&SD discovery is hard enough to revive a directory-first story.

## Results by channel

### 1. Google-equivalent search (WebSearch)

**Queries:** `Hong Kong Census and Statistics Department population statistics API JSON`; follow-up `site:data.gov.hk censtatd table 115-01011 population`.  
**Wall time to first official candidate:** under 2 minutes (SERP).  
**Relevant results (original publishers):**

| Result | URL | Publisher vs intermediary |
|---|---|---|
| C&SD API User Guide | `https://www.censtatd.gov.hk/en/API_Guide.html` | Official. Documents `GET https://www.censtatd.gov.hk/api/get.php` with `id`, `lang`, `full_series=1` |
| C&SD list of available APIs | `https://www.censtatd.gov.hk/en/API.html` | Official. Includes Vital events `id=115-01011&lang=en&full_series=1` |
| DATA.GOV.HK package ST-02 | `https://data.gov.hk/en-data/dataset/hk-censtatd-tablechart-115-01011` | Portal listing of C&SD table 115-01011 |
| Web-table data dictionary PDF | `https://www.censtatd.gov.hk/datagovhk/WT_data_dict_en.pdf` | Official. Dated 8 March 2023 in the PDF text |
| Population by sex and age group (table 110-01001) | `https://data.gov.hk/en-data/dataset/hk-censtatd-tablechart-110-01001/...` | Official, **different table**. SERP preferred this example over ST-02 until the table-id query |

**Access / auth:** Open HTTPS GET. No API key in the guide or list pages.  
**Coverage / freshness from SERP alone:** Guide and list pages advertise full-series JSON. SERP does **not** prove a live payload or a latest year.  
**Docs:** API Guide, data dictionary PDF, Python snippet on the Guide.  
**Integration instructions:** Guide states required query parameters. Dictionary PDF still describes a GET `param` encrypted string as mandatory. Those two docs do not tell the same first-call story.  
**Missing / failures:** Which table id matches “population” (110-01001 vs 115-01011 vs census 170-*). Commercial reuse not in the first SERP hit (it is on C&SD Important Notices, found later).  
**Verification limitation:** Search finds links. It does not verify `full_series` or CSV resource behaviour.

### 2. LLM-assisted research workflow

**Workflow:** Same starting query. Agent ranks SERP hits, proposes a shortlist, and decides which URL to GET.  
**Wall time:** about 3–5 minutes to shortlist; plus GET verification.  
**Shortlist produced (this session):**

1. Prefer C&SD `get.php` over RapidAPI world-population scrapers.
2. Prefer DATA.GOV.HK package `hk-censtatd-tablechart-115-01011` because it is frozen sample ST-02.
3. Prefer API Guide required parameters (`id`, `lang`, `full_series=1`) over copying a table page without query flags.
4. Defer APIs.io CKAN catalog and RapidAPI census collections. They are not the C&SD web-table API.

**Value observed:** Faster triage than reading the 2 MB API list HTML.  
**Biases and failure modes:**

- Prior repo knowledge of ST-02 is a **bias**. A cold LLM seeing only the first SERP would likely GET table **110-01001** (Population by sex and age group), which the Guide uses as the worked example. That would still be a valid C&SD official JSON API. It would **not** be the frozen ST-02 row.
- Synthesis can treat HTTP 200 as success. This table returns 200 with `header.status.name=Fail` when `full_series` is omitted.
- The data dictionary PDF can be read as requiring an encrypted `param`. A working full-series GET does not use that field.

**Missing:** A recorded evidence ledger in the alternatives themselves (what was GET-checked, when, which parameter failed).

### 3. Official Hong Kong portals (DATA.GOV.HK and C&SD)

**Entry:** DATA.GOV.HK dataset page plus C&SD API list, API Guide, and Important Notices.  
**Primary objects:**

- Package `hk-censtatd-tablechart-115-01011` (Vital events)
- JSON resource already pointing at `get.php?id=115-01011&lang=en&full_series=1`
- CKAN `package_show` for the same id
- C&SD `https://www.censtatd.gov.hk/en/API.html` (Vital events row present)
- C&SD Important Notices `https://www.censtatd.gov.hk/en/page_31.html`

**Hands-on GET verification (Grade A). User-Agent `KnowTheShape-research/1.0`:**

| URL | HTTP | Content-Type | Observation |
|---|---:|---|---|
| `https://www.censtatd.gov.hk/api/get.php?id=115-01011&lang=en&full_series=1` | 200 | application/json | `header.status.name=Success`, `code=0`. Title “Vital events”. `noOfRecords=1984`. Periods **1961–2025**. Last record includes `period=2025`, `sv=DEATH`, `figure=-0.9`. Query clock `header.count.started=2026-11-11T17:11:52+00:00`. Help URL in JSON: `web_table.html?id=115-01011&api_popup=1`. |
| Same URL, no extra `Accept` header (`curl` + UA only) | 200 | application/json | Same success JSON, body length 467777. **Empty HTML body did not reproduce** on this table and UA today. |
| `https://www.censtatd.gov.hk/api/get.php?id=115-01011&lang=en` (omit `full_series`) | 200 | application/json | `header.status.name=Fail`, `code=1`, `description=Validation error`, `message=["Parameter is not defined"]`, `noOfRecords=0`. |
| `https://www.censtatd.gov.hk/api/get.php?id=115-01011` (id only) | 200 | application/json | Fail. Messages include `Lang code is not defined` and `Parameter is not defined`. |
| `https://data.gov.hk/en-data/api/3/action/package_show?id=hk-censtatd-tablechart-115-01011` | 200 | application/json;charset=utf-8 | `success=true`. `license_id` and `license_title` empty. `isopen=false`. `update_frequency=As and when needed`. `metadata_modified=2026-11-10T16:31:10.495729`. Nine resources. JSON EN url equals the working `get.php` with `full_series=1`. |
| `https://www.censtatd.gov.hk/en/web_table.html?id=115-01011&full_series=1&download_csv=1` (CKAN-listed CSV EN) | 200 | **text/html** | Body starts `<!DOCTYPE html>` / `<title>Web Table</title>`. **Not a CSV file.** CKAN `format=CSV` does not match this GET. |
| `https://www.censtatd.gov.hk/en/API.html` | 200 | text/html | Large HTML list. Vital events endpoint with `full_series=1` is present. |
| `https://www.censtatd.gov.hk/en/API_Guide.html` | 200 | text/html | Guide reachable. Required `full_series=1`. |
| `https://www.censtatd.gov.hk/en/page_31.html` | 200 | text/html | Intellectual Property Rights Notice. Statistical Information may be reused free for commercial and non-commercial use with acknowledgement and modification marking. Not legal advice. |
| `https://data.gov.hk/en/terms-and-conditions` | 200 | text/html | Portal terms page reachable. |
| `https://www.censtatd.gov.hk/en/page_1167.html` | **404** | n/a | Older coverage-sample “terms page to open” candidate. **Not used as a live terms URL on this pass.** |

**Access:** Open GET. No key on verified JSON. Authentication not required for this table.  
**Coverage:** Payload covers yearly vital-event series (`freq=Y`) with fields `SEX`, `sv`/`svDesc`, `figure`, `sd_value`. Choosing “population” still requires picking among many C&SD table ids.  
**Freshness:** Portal text says “As and when needed.” CKAN metadata_modified is 2026-11-10. Payload includes year **2025**. That is period coverage in the series, not a minute-level capture_date like the traffic XML.  
**Integration:** Copying the CKAN JSON resource URL works. Copying the CKAN CSV resource URL returns HTML. Omitting `full_series` returns HTTP 200 Fail JSON. The 2023 dictionary PDF still talks about encrypted `param` for GET.  
**Time:** Finding the official API list or DATA.GOV.HK package was under 5 minutes if you already know those hosts. Comparing JSON success vs Fail vs HTML-for-CSV took the extra GET window.

### 4. APIs.io

**Queries:** `site:apis.io Hong Kong Census Statistics API`.  
**Results relevant to the task:**

| Listing | Role | Fit for this task |
|---|---|---|
| DATA.GOV.HK CKAN Action API | Catalog search (`package_search`, `package_show`) | Finds packages. **Does not** document C&SD `get.php` parameters or `full_series`. |
| Hong Kong GeoData Store | Geodata / geocoding | Not vital events. |
| US Census Bureau Decennial API | United States census | Wrong country. Easy to confuse with “census API” wording. |

**Access:** CKAN catalog is open. US Census listings are a different publisher.  
**Coverage / freshness / C&SD integration:** No structured Access/coverage/freshness profile for table `115-01011` was found on this pass.  
**Gap:** APIs.io did **not** surface the C&SD web-table `get.php` API as a first-class listing for this query.  
**Time:** about 5–8 minutes to confirm mismatch.  
**Limitation:** Search may miss an unindexed C&SD listing. Confidence that “no C&SD `get.php` listing exists on APIs.io” is **medium**, not absolute.

### 5. RapidAPI

**Queries:** `RapidAPI Hong Kong census statistics population API`; `site:rapidapi.com Hong Kong census statistics OR censtatd OR "data.gov.hk"`.  
**Results:** World Population, World Geo Data, US Census collections, IdealSpot, TAMU. **No official C&SD / DATA.GOV.HK vital-events listing appeared in this search pass.**  
**Access:** Marketplace subscription key on those products. Conflicts with BYOK-to-original-publisher (D-008 / D-010) if KnowTheShape copied that model.  
**Coverage / freshness:** Marketplace claims. Not verified with a paid call (no signup).  
**Integration:** Playground snippets for third-party population APIs, not for C&SD `get.php`.  
**Gap:** Does not complete the stated task of integrating **Hong Kong official** vital-events statistics.  
**Time:** about 5 minutes to identify mismatch.  
**Limitation:** No authenticated RapidAPI browse. Confidence **medium** that C&SD open data is absent.

## Comparative assessment

| Channel | Found official C&SD ST-02 / `get.php`? | Access clarity | Freshness evidence | Docs / first-call guidance | BYOK to publisher |
|---|---|---|---|---|---|
| Google search | **Yes** (fast). First hits were C&SD Guide/list; ST-02 package needed a table-id query | Partial. Guide names `full_series`; dictionary PDF names encrypted `param` | Weak until GET | Guide + PDF, not a checked first call | Yes (link-out) |
| LLM + search | **Yes** if biased to ST-02. Cold path likely 110-01001 instead | Partial. 200 can be misread as success | Weak until GET | Ranks official over hubs | Yes |
| DATA.GOV.HK + C&SD + GET | **Yes** (authoritative) | Open JSON when URL includes `full_series=1`. Weak if caller omits it or uses CKAN CSV URL | Payload years through 2025; portal “As and when needed”; CKAN `license_*` empty | Guide yes; CSV listing URL is HTML; Fail JSON on missing params | Yes |
| APIs.io | **No** C&SD `get.php` listing this pass | CKAN catalog only | N/A for this table | US Census OpenAPI is a distractor | Catalog yes; C&SD table no |
| RapidAPI | **No** official C&SD listing this pass | Marketplace key | Unverified | Third-party playgrounds | No (hub key) |

**Measured fact (strongest evidence this pass):** On 2026-11-12 UTC+8, `GET .../get.php?id=115-01011&lang=en&full_series=1` returned HTTP 200 JSON Success with 1984 records and `period` through **2025**. The same path without `full_series` returned HTTP **200** JSON Fail (`Validation error` / `Parameter is not defined`). The CKAN-listed English CSV URL returned HTTP 200 **text/html** titled “Web Table”.

**Negative finding:** For this official C&SD statistics task, Google + C&SD/DATA.GOV.HK already discover the publisher quickly. A new Asia directory would not have been the scarce step. APIs.io and RapidAPI were **worse** for this official-open-data task. Discovery was **also easy** outside high-traffic transport.

**Negative finding (HTML empty body):** Prior Track 01 notes described an empty HTML body when `Accept` was omitted on a C&SD `get.php` call (table 170-05015). That failure **did not reproduce** on ST-02 with UA `KnowTheShape-research/1.0` on this pass. Do not cite empty HTML as a current ST-02 fact.

## Differentiation claims (hypotheses scored)

| Claim | Result on this task | Label |
|---|---|---|
| Access-first source discovery | **Weak as discovery advantage.** Official C&SD Guide, API list, and DATA.GOV.HK package appear in search quickly. Access still matters after find, because several table ids look like “population” and two official docs disagree on GET parameters. | Hypothesis partially supported for **evaluation**, not for first find |
| Structured source evidence | **Supported as researcher need.** HTTP 200 is not success. CKAN `format=CSV` is not a CSV GET. Empty `license_id` on the package is not “no terms exist.” | Hands-on supports the *need*; product UI untested |
| Coverage / freshness transparency | **Partially supported.** Period 2025 is in the payload. Portal frequency is “As and when needed,” which does not say which year is latest. This is a weaker freshness miss than the traffic dashboard CSV dated 2026-06-11. | Grade A observation, smaller effect than traffic |
| BYOK connection playbooks | **Supported for parameterized table APIs.** Required `full_series=1` and `lang`. CKAN CSV/XLSX URLs that hit `web_table.html` are not copy-paste downloads. Thin playbook would help. Open JSON with the listed JSON URL needs only a short GET recipe. | Hypothesis for this source class |
| Verified Integration Knowledge | **Plausible asset class.** Durable artifact is “GET this URL, expect Success/Fail JSON, do not treat CSV resource as a file.” Not a longer Asia index. | Researcher interpretation; not monetisation proof |

**KnowTheShape vs Google + LLM + official docs today:** **Unproven as a shipped product.** This pass shows a **gap those tools leave** (parameter Fail behind HTTP 200, HTML behind a CSV listing, docs disagreement, empty CKAN licence fields). It does **not** show that builders prefer KnowTheShape, change shortlists, or return.

## Product scope implications (A / B / C)

| Scope | What it is | Fit to this evidence | Cost / risk |
|---|---|---|---|
| **A. General API / data discovery platform** | Broad catalog / index ambition | **Poor.** Discovery was easy here too. C&SD already publishes an API list. APIs.io indexes the CKAN catalog. | High build; weak differentiation |
| **B. Access-first evaluation and trusted shortlisting** | Compare Access, coverage, freshness, licence, official links | **Best primary fit.** Matches Fail-vs-Success JSON, HTML-for-CSV, empty CKAN licence vs C&SD notices. | Medium research cost; still needs Experiment 1 later |
| **C. Verified Integration Knowledge + BYOK playbooks** | Evidence ledger + first successful call recipes | **Selective add-on.** High value for `full_series` / `lang` and for CKAN file URLs that are HTML apps. Overkill if applied before B is tested with users. | Highest maintenance (playbooks expire) |

**Smallest scope that could still improve this task:**  
**B as the core**, with **thin C only where the listing URL is not a working first call** (omit `full_series`, CKAN CSV/XLSX `web_table.html` URLs). Do not start with A. Do not build proxy or billing to “complete” connection.

## Does this confirm or weaken the traffic-task Narrow recommendation?

**It confirms Narrow to evaluation-first B + thin C.**

- Traffic-task conclusion was that discovery was easy for high-traffic transport, and the gap was evaluation (stale vs live feeds, bare TDAS URL failure).
- C&SD task shows the same split on a **non-transport** official statistics class. Discovery of C&SD `get.php` and the DATA.GOV.HK package was easy. Evaluation gaps are parameter Fail behind HTTP 200, HTML instead of CSV, and licence fields missing on CKAN.
- It **does not** revive a directory-first (scope A) story. If anything, a second easy-discovery class **weakens** “builders cannot find Asia sources at all” a bit more, still without proving H01 as user pain.

## Limitations and confidence

| Item | Confidence | Note |
|---|---|---|
| Success JSON with `full_series=1` and Fail JSON without it | **High** | Direct GET, status in payload |
| CKAN CSV URL returns HTML | **High** | Direct GET, `Content-Type: text/html` |
| Google / C&SD / DATA.GOV.HK find the official API fast | **High** for this query | One table class |
| Empty HTML body without Accept | **Not observed** on ST-02 today | Do not generalise the older 170-05015 note onto this table |
| APIs.io / RapidAPI lack C&SD `get.php` | **Medium** | Search-based; no full crawl; no RapidAPI login |
| Builders feel this pain often enough | **Unknown** | No interviews; Experiment 1 deferred 0/10 |
| KnowTheShape UI would change behaviour | **Unknown** | Product with these fields not tested with users |
| Generalisation beyond official HK C&SD web tables | **Low–medium** | Two same-task classes (traffic + C&SD), both official open data |

## Proceed / Narrow / Pivot / Stop

**Recommendation: Narrow (unchanged).**

- **Narrow** the product bet toward **evaluation after discovery** (scope B) plus selective connection guidance (thin C). Do not sell “Asia discovery index” as the primary story for Hong Kong official statistics either.
- **Proceed** with evidence-led research and later Experiment 1 on a usable stimulus. Keep documenting parameter and format failures with Grade A GETs.
- **Do not Proceed** to Phase 1 scaffold (D-014).
- **Do not Pivot** away from Asia / SEA vision or from BYOK / no-proxy.
- **Do not Stop** the research programme. The Fail-JSON and HTML-for-CSV observations are real evaluation gaps.

## Bottom line

For this Census and Statistics Department vital-events table (frozen sample ST-02), **finding** an official machine-readable source is easy with Google, the C&SD API list, and DATA.GOV.HK. **Knowing that HTTP 200 can be a validation failure, that a CSV listing can be an HTML page, and where reuse terms actually live** is where alternatives leave a gap. That supports the same evaluation-and-evidence story as the traffic pass, under BYOK. It does not validate demand, does not lift D-014, and does not justify a general discovery platform build.
