# Product differentiation validation — same-task benchmark

**Filed:** 2026-11-12  
**Kind:** Evidence-led research under D-024. Not Experiment 1. Not Phase 1 approval.  
**Governance:** Experiment 1 remains deferred at **0/10** with original bars. D-014 stays closed. No R-004–R-007 or R-009 promotion. BYOK / no key custody / no proxy observed (no credentials collected; no proxy calls).  
**Builds on (not redone):** [h01-h02-evidence-reassessment-2026-11-12.md](./h01-h02-evidence-reassessment-2026-11-12.md), [competitor-benchmark.md](./competitor-benchmark.md) desk pass, [ws1-asia-gap-closure.md](./ws1-asia-gap-closure.md), [hypothesis-evidence-matrix.md](./hypothesis-evidence-matrix.md), [coverage-sample-results.md](../hong-kong/coverage-sample-results.md) (HT-01 / HT-02 supply already scored).

## Task selection and rationale

**Task (fixed wording used for every channel):**  
Find a machine-readable Hong Kong **road traffic speed** data source that a developer could integrate. Record access method, authentication, coverage/freshness evidence, documentation, integration steps, reuse terms if findable, and what is still missing.

**Why this task (grounded, not invented demand):**

- Hong Kong is the initial exploration market (D-022).
- Transport speed/detector feeds are already in the frozen coverage sample as high-traffic rows HT-01 and HT-02 ([coverage-sample-design.md](../hong-kong/coverage-sample-design.md)).
- Prior coverage work already showed supply exists and that some traffic APIs need non-obvious parameters (failure note on HT-07 / HT-20 pattern). This task therefore stresses **evaluation and connection after discovery**, which matches the H02-leaning desk reassessment, without inventing a customer or interview.

**Not claimed:** That a real S1 builder asked for this today. No demand signal is manufactured from the task choice.

## Test methodology

| Rule | Setting |
|---|---|
| Date | 2026-11-12 (UTC+8) |
| Operator | Cursor research agent (hands-on HTTP + WebSearch). Not a recruited participant. |
| Time budget | Target ≤12 minutes wall time per channel for discovery-to-first-usable-URL. Extra time allowed only to verify Access/freshness with HTTP GET. |
| Starting query (shared) | `Hong Kong road traffic speed open data API` |
| Channels | Google-equivalent WebSearch; LLM-assisted interpretation of those results; official DATA.GOV.HK; APIs.io; RapidAPI |
| Success for a channel | Original publisher URL identified; access method stated; at least one field of coverage or freshness evidenced; docs or dataspec linked if present |
| Explicit limits | No RapidAPI account signup. No API keys. No proxy. Researcher already knew HT-01/HT-02 from the repo; **channel scores below treat first discovery from that channel alone**, and list prior knowledge as a bias. |
| Evidence grade | Hands-on GETs = Grade A for those URLs. Search SERP synthesis = Grade A for “what the SERP returned,” not for claim truth. Product differentiation scores below = researcher interpretation (not Experiment 1 behaviour). |

## Results by channel

### 1. Google-equivalent search (WebSearch)

**Queries:** `Hong Kong road traffic speed open data API`; follow-ups not required for first hit.  
**Wall time to first official candidate:** under 2 minutes (SERP).  
**Relevant results (original publishers):**

| Result | URL | Publisher vs intermediary |
|---|---|---|
| Traffic Speed Map / dashboard CSV | `https://dashboard.data.gov.hk/api/traffic-speed?format=csv` | DATA.GOV.HK / TD (official) |
| Strategic / major roads dataset | `https://data.gov.hk/en-data/dataset/hk-td-sm_4-traffic-data-strategic-major-roads` | Transport Department via DATA.GOV.HK |
| TDAS route speed/journey API listing | `https://data.gov.hk/en-data/dataset/hk-td-tis_28-traffic-data-tdas` | Transport Department / hkemobility |
| Dataspec PDF (City Dashboard speed map) | `https://datagovhk.blob.core.windows.net/dataset/traffic-speed/traffic-speed-citydashboard-dataspec.pdf` | Official dataspec |

**Access / auth:** Open HTTPS GET for the dashboard CSV and detector XML feeds. No API key observed for those URLs. TDAS is listed as JSON API; bare call failed (see verification).  
**Coverage / freshness from SERP alone:** Update frequency claims (1–5 minutes) appear in portal copy. SERP does **not** prove the payload is current.  
**Docs:** Dataspec PDF linked from SERP.  
**Integration instructions:** SERP snippets show field names (`link_id`, `traffic_speed`, `capture_date`) for the dashboard CSV. Not a step-by-step playbook.  
**Missing / failures:** Which of several TD products to pick; commercial terms not in the SERP; TDAS parameters unknown from the listing URL alone.  
**Verification limitation:** Search finds links. It does not verify freshness or working parameters.

### 2. LLM-assisted research workflow

**Workflow:** Same starting query; agent ranks SERP hits, proposes a shortlist, and decides which URL to GET.  
**Wall time:** ~3–5 minutes to shortlist; plus GET verification.  
**Shortlist produced:** Prefer official TD / DATA.GOV.HK over TomTom/HERE/RapidAPI scrapers. Prefer detector or speed-map feeds with documented fields.  
**Value observed:** Faster triage than reading every portal page.  
**Failure modes observed:**

- Synthesis can treat all “every 5 minutes” claims as equal without GET.
- Without a GET, the agent would not have known the dashboard CSV `capture_date` was **2026-06-11** while the strategic-roads XML dated **2026-11-12** (see channel 3 verification).
- Prior repo knowledge of HT-01/HT-02 is a bias. A cold LLM with only SERP text would still likely land on DATA.GOV.HK.

**Missing:** Stable evidence ledger (what was checked, when). Connection parameters for TDAS.

### 3. Official Hong Kong portals (DATA.GOV.HK)

**Entry:** Direct dataset pages from search / portal browse.  
**Primary datasets used:**

- `hk-td-sm_4-traffic-data-strategic-major-roads`  
- Traffic speed map / dashboard resources  
- Smart lampposts traffic detectors  
- TDAS journey-time API listing  

**Hands-on GET verification (Grade A):**

| URL | HTTP | Content-Type | Observation |
|---|---:|---|---|
| `https://static.data.gov.hk/td/traffic-data-strategic-major-roads/info/traffic_speed_volume_occ_info.csv` | 200 | text/csv | Location metadata; headers include `District`, `Road_EN`, lat/long (HT-01 family). |
| `https://resource.data.one.gov.hk/td/traffic-detectors/irnAvgSpeed-all.xml` | 200 | text/xml | Live `segment_speed_list`; `<date>2026-11-12</date>` `<time>00:55:00</time>` (HT-02 family). |
| `https://dashboard.data.gov.hk/api/traffic-speed?format=csv` | 200 | text/csv | Returns rows, but `capture_date` values are **2026-06-11T15:33:00** on 2026-11-12 check. **Stale relative to claim of frequent update.** |
| `https://resource.data.one.gov.hk/td/traffic-detectors/rawSpeedVol_SLP-all.xml` | 200 | text/xml | Live raw speed/volume list dated 2026-11-12. |
| `https://tdas-api.hkemobility.gov.hk/tdas/api/route` (bare GET) | **500** | — | Listing exists; bare URL is not a working first call. Spec PDF linked from dataset page. |
| `https://data.gov.hk/en/terms-and-conditions` | 200 | text/html | Portal terms page reachable (reuse class still “allowed with conditions” per prior Track 01 reading; not re-litigated as legal advice here). |

**Access:** Mostly open file/API URLs. No key for verified XML/CSV. TDAS needs documentation beyond the bare URL.  
**Coverage:** Strategic roads / segments / lampposts / speed map are separate products. Portal does not present a single “choose by Access/coverage/freshness” comparison card.  
**Freshness:** Portal text says frequent updates. Hands-on shows **at least one advertised feed can be months stale** while siblings are current.  
**Integration:** Dataspec PDFs exist. First successful call for TDAS is not copy-paste from the resource URL alone.  
**Time:** Finding the dataset page &lt;5 minutes if you already know DATA.GOV.HK. Comparing which feed is live and callable took additional GETs (~5–10 minutes).

### 4. APIs.io

**Queries:** Hong Kong traffic via WebSearch constrained to APIs.io; opened HK GeoData Store profile.  
**Results relevant to the task:**

| Listing | Role | Fit for this task |
|---|---|---|
| TomTom Traffic Flow API | Commercial global traffic | Not TD open data. Keyed commercial API. |
| HERE Real-Time Traffic API | Commercial global traffic | Same. |
| Hong Kong GeoData Store | Official geodata / geocoding-oriented | **Not** road traffic speed detectors. |

**Access:** Commercial keys for TomTom/HERE. GeoData Store is a different job.  
**Coverage / freshness / TD integration:** No structured Access/coverage/freshness profile for Transport Department open feeds was found on this pass.  
**Gap:** APIs.io did **not** surface the HT-01/HT-02 class of DATA.GOV.HK traffic detector resources for this query.  
**Time:** ~5–8 minutes to confirm mismatch.  
**Limitation:** Search may miss an unindexed or poorly tagged TD listing. Confidence that “no TD listing exists on APIs.io” is **medium**, not absolute.

### 5. RapidAPI

**Queries:** Hong Kong traffic + RapidAPI; Transport Department + RapidAPI.  
**Results:** Third-party Google Maps traffic alerts and Waze-style APIs (RapidAPI marketplace key, `X-RapidAPI-Key`).  
**No official Transport Department / DATA.GOV.HK traffic feed listing appeared in this search pass.**  
**Access:** Marketplace subscription key. Conflicts with BYOK-to-original-publisher (D-008 / D-010) if KnowTheShape copied that model.  
**Coverage / freshness:** Marketplace listing claims; not verified with a paid call (no signup).  
**Integration:** Playground snippets for the scraper APIs, not for TD open data.  
**Gap:** Does not complete the stated task of integrating **Hong Kong official** road speed open data.  
**Time:** ~5 minutes to identify mismatch.  
**Limitation:** No authenticated RapidAPI browse. Confidence **medium** that TD open data is absent.

## Comparative assessment

| Channel | Found official TD speed source? | Access clarity | Freshness evidence | Docs / first-call guidance | BYOK to publisher |
|---|---|---|---|---|---|
| Google search | **Yes** (fast) | Partial | Weak until GET | Partial (PDF links) | Yes (link-out) |
| LLM + search | **Yes** (fast triage) | Partial | Weak until GET | Partial | Yes |
| DATA.GOV.HK | **Yes** (authoritative) | Good for open files; weak for TDAS bare URL | **Mixed** (live XML vs stale dashboard CSV) | Dataspecs yes; playbook no | Yes |
| APIs.io | **No** for TD open speed (this pass) | N/A for TD | N/A | Commercial OpenAPI for others | Commercial keys |
| RapidAPI | **No** for TD open speed (this pass) | Marketplace key | Unverified | Scraper playground | No (hub key) |

**Measured fact (strongest evidence this pass):** On 2026-11-12, `dashboard.data.gov.hk/api/traffic-speed?format=csv` returned `capture_date` **2026-06-11**, while `irnAvgSpeed-all.xml` returned **2026-11-12**. Discovery alone is not evaluation. Freshness must be checked on the payload.

**Negative finding:** For this Hong Kong open traffic-speed task, Google + official portal already discover the right publishers quickly. A new Asia directory would not have been the scarce step. APIs.io and RapidAPI were **worse** for this official-open-data task, not competitors that already solved evaluation.

## Differentiation claims (hypotheses scored)

| Claim | Result on this task | Label |
|---|---|---|
| Access-first source discovery | **Weak as discovery advantage.** Official open URLs appear in Google quickly. Access clarity still helps once multiple TD products appear (open CSV/XML vs parameterized JSON vs marketplace key). | Hypothesis partially supported for **evaluation**, not for first find |
| Structured source evidence | **Supported as researcher need.** Without GET + recorded date/URL, stale dashboard CSV looks as “live” as current XML. | Hands-on supports the *need*; product UI untested |
| Coverage / freshness transparency | **Supported.** Update-frequency text on the portal disagreed with observed `capture_date` on one feed. | Grade A observation |
| BYOK connection playbooks | **Supported for TDAS-shaped failures.** Bare `tdas-api.../route` returned HTTP 500. A playbook with required parameters and “do not treat listing URL as first successful call” would help. Open CSV/XML need only a short GET recipe. | Hypothesis for subset of sources |
| Verified Integration Knowledge | **Plausible asset class.** The durable artifact is “which URL was GET-checked when, what fields, what failed,” not a longer index of Asia APIs. | Researcher interpretation; not monetisation proof |

**KnowTheShape vs Google + LLM + official docs today:** **Unproven as a shipped product.** This pass shows a **gap those tools leave** (freshness verification, first-call failures, comparable Access). It does **not** show that builders prefer KnowTheShape, change shortlists, or return (H01/H02/H04 still need later Experiment 1 on a usable product).

## Product scope implications (A / B / C)

| Scope | What it is | Fit to this evidence | Cost / risk |
|---|---|---|---|
| **A. General API / data discovery platform** | Broad catalog / index ambition | **Poor.** Discovery was easy here. APIs.io already indexes many APIs. “Another directory” was already rejected by the desk reassessment. | High build; weak differentiation |
| **B. Access-first evaluation and trusted shortlisting** | Compare Access, coverage, freshness, licence, official links | **Best primary fit.** Matches the stale-vs-live and multi-product confusion observed. | Medium research cost; still needs Experiment 1 later |
| **C. Verified Integration Knowledge + BYOK playbooks** | Evidence ledger + first successful call recipes | **Selective add-on.** High value for TDAS-like failures; overkill if applied to every open CSV before B is proven with users. | Highest maintenance (playbooks expire) |

**Smallest scope that could still improve this task:**  
**B as the core**, with **thin C only for sources where the listing URL is not a working first call** (parameterized APIs, known 4xx/5xx bare URLs). Do not start with A. Do not build proxy/billing to “complete” connection.

## Limitations and confidence

| Item | Confidence | Note |
|---|---|---|
| Stale dashboard CSV vs live XML | **High** | Direct GET, timestamps in payload |
| Google finds official TD sources fast | **High** for this query | One task only |
| APIs.io / RapidAPI lack TD open speed feeds | **Medium** | Search-based; no full site crawl; no RapidAPI login |
| Builders feel this pain often enough | **Unknown** | No interviews; Experiment 1 deferred 0/10 |
| KnowTheShape UI would change behaviour | **Unknown** | Product with these fields not tested with users |
| Generalisation beyond HK traffic speed | **Low–medium** | One representative task by design |

## Proceed / Narrow / Pivot / Stop

**Recommendation: Narrow.**

- **Narrow** the product bet toward **evaluation after discovery** (scope B) plus selective connection guidance (thin C). Do not sell “Asia discovery index” as the primary wedge for Hong Kong open traffic data.  
- **Proceed** with evidence-led research and later Experiment 1 on a usable stimulus. Keep documenting freshness/access failures with Grade A GETs.  
- **Do not Proceed** to Phase 1 scaffold (D-014).  
- **Do not Pivot** away from Asia / SEA vision or from BYOK / no-proxy.  
- **Do not Stop** the research programme. The freshness miss and TDAS bare-URL failure are real evaluation gaps.

## Next owner decision (recommendation only)

1. Accept or reject **Narrow to evaluation-first (B) + selective playbooks (thin C)** as the working differentiation story for the next research cycle.  
2. Keep Experiment 1 deferred until a usable product can show Access/coverage/freshness fields (D-024).  
3. Optional follow-up research (no recruitment): one more same-task benchmark on a **non-transport** HK source class (e.g. C&SD table API) to test whether discovery stays easy outside high-traffic transport.

## Bottom line

For this Hong Kong road traffic speed task, **finding** an official source is easy with Google and DATA.GOV.HK. **Choosing a live, callable feed and knowing Access/freshness** is where alternatives leave a gap. That supports an evaluation-and-evidence wedge under BYOK. It does not validate demand, does not lift D-014, and does not justify a general discovery platform build.
