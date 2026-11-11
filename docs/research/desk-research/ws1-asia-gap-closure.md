# WS1 Gap Closure — Asia / SEA regional discovery pain

**Started:** 2026-11-11  
**Updated:** 2026-11-11 (second pass — AG-20–AG-28 + AG-15 enrichment)  
**Trigger:** Owner set **Direction A (Regional API Discovery)** as the priority exploration hypothesis (D-020).  
**Goal:** Find evidence that developers **cannot find or evaluate suitable local/regional APIs**, not that Asia APIs exist.  
**Focus markets:** Japan, Hong Kong, Singapore, Indonesia, Thailand, Vietnam, Malaysia.  
**Out of scope this pass:** WS2–WS4, Phase 1, MCP/product build.

## Binding rules for this file

- **D-020** = strategic working hypothesis only. Not validated demand.  
- **D-014** unchanged. Experiment 1 = **0** sessions. Original Success / Mixed / Does-not-support bars unchanged.  
- **Hypothesis IDs** are locked to [product-proposal.md](../../product/product-proposal.md):  
  - **H01** — Asia discovery/evaluation time / catalog vs Google–GitHub–docs  
  - **H02** — Access / licensing / freshness metadata changes shortlists  
  - **H03** — Natural-language search beats filters alone  
  - **H04** — Developers return to a free regional catalog  
- Where an intake brief used H02/H03/H04 for docs/auth/freshness/breakage friction, those labels are recorded as **brief friction tags** and mapped to **product H02** unless the evidence is truly NL search (H03) or catalog return (H04).  
- Direct user/developer pain ≠ maintainer solution signal ≠ official supply docs.  
- Multiple pages from the **same project** = one case (update in place).

## Success criteria for this gap pass

| Outcome | Meaning |
|---|---|
| Stronger H01 Asia | Multiple independent Grade A cases of “needed a local/regional API/data source and struggled to find or shortlist” |
| Access/freshness adjacent | Grade A/B cases of knowing the source exists but failing on access, docs, or breakage — useful for **product H02**, **not** a substitute for discovery demand |
| Still unknown | Searches return portals/directories/supply only → record as **unknown**, do not invent demand |

---

## Country / market log (Gap Closure) — AG-01–AG-19 preserved

### Singapore

| ID | Claim | Source | Date | Grade | Supports / challenges | Limitations |
|---|---|---|---|---|---|---|
| AG-01 | Builder asks how to integrate Grab / CDG Zig / Strides Premier APIs into their own app (white-label); thread does not surface a public self-serve answer. | [r/drivingsg](https://www.reddit.com/r/drivingsg/comments/1mju8dw/ride_hailing_digital_service_integration/) | 2025-08-07 | A | **Partial H01/access:** looking for local ride-hailing APIs | Low engagement; may be partner-gated more than “directory missing” |
| AG-02 | GrabExpress partner path: apply via Grab Platform form; onboarding 1–4 weeks; commercial agreement; **≥50 daily deliveries** to go live. | [Grab Help](https://help.grab.com/merchant/en-sg/4404599730841-How-do-I-become-GrabExpress-API-partner); [What is GrabExpress API](https://help.grab.com/merchant/en-sg/4404599733273) | accessed 2026-11-11 | A (official access rules) | Challenges “self-serve directory unlocks Grab”; supports Access clarity value (**H02**) | Official help = access policy, not discovery complaint |
| AG-03 | Unofficial TypeScript wrapper for data.gov.sg transport APIs states an API key is required and is **currently no longer obtainable** via `developers.data.gov.sg`. | [nc1z/datagovsg-ts](https://github.com/nc1z/datagovsg-ts) | accessed 2026-11-11 | A (maintainer claim) | Access/freshness of **how to start** (**H02**); not “API does not exist” | Cross-check OFF-SG: current guide says key optional for testing; repo has low stars |
| AG-04 | Community MagicMirror module issue: LTA DataMall endpoint migration broke retrieval; fix requires switching to `v3/BusArrival` HTTPS paths. | [MMM-SG-Transport-V2#3](https://github.com/mosesyong/MMM-SG-Transport-V2/issues/3) | opened 2025-07-26 | A | **H02** freshness / docs drift | Integrator already found the API; breakage ≠ discovery |
| AG-05 | Third-party guide consolidates LTA DataMall, OneMap, and data.gov.sg (different keys, headers, licences, rate limits). Official data.gov.sg guide: APIs public without key for testing; production key recommended. | [olano.sg guide](https://olano.sg/resources/singapore-government-data-apis); [guide.data.gov.sg API overview](https://guide.data.gov.sg/developer-guide/api-overview) | accessed 2026-11-11 | C / A mix | Fragmented **official** surfaces → evaluation cost (**H02**) | Consolidation guides are Grade C for demand; official pages = Grade A for access rules |

### Hong Kong

| ID | Claim | Source | Date | Grade | Supports / challenges |
|---|---|---|---|---|---|
| AG-06 | Stack Overflow: beginner wants to use HK government real-time parking vacancy JSON on a Weebly page; struggles to extract a field from the API response. | [SO 75106497](https://stackoverflow.com/questions/75106497/extract-data-from-json-in-url-real-time) | 2023-01 | A | Docs/DX after finding URL — **not** “cannot find API” (**H02** adjacent) |
| AG-07 | Stack Overflow: user must reverse-engineer ITF.gov.hk JS-rendered table → token + Project Search APIs; believed they needed scrape HTML. | [SO 73358914](https://stackoverflow.com/questions/73358914/how-can-i-web-scrape-a-government-website-with-python-i-cannot-properly-do-it) | 2022-08 | A | **Discovery of the actual API** behind a gov site is hard (**partial H01**) |
| AG-08 | Agent skill / MCP projects exist to help agents use data.gov.hk correctly (CKAN + filter + historical APIs). | [errchh/hk-open-data](https://github.com/errchh/hk-open-data); [mcp-open-data-hk](https://github.com/mcp-open-data-hk/mcp-open-data-hk) | accessed 2026-11-11 | C | Maintainer **solution signal** only — not independent user demand |

### Japan

| ID | Claim | Source | Date | Grade | Supports / challenges |
|---|---|---|---|---|---|
| AG-09 | NTT engineer blog (EN): when mashing up APIs you must first find an API with the data you need; lists PublicAPIs / ProgrammableWeb; for **Japanese** APIs points to Mashup Awards list (~250). | [engineers.ntt.com](https://engineers.ntt.com/entry/2016/08/12/131653) | 2016-08-12 | B/A old | Historical recognition of JP discovery job | **2016** |
| AG-10 | Author built Linked Data API Navi because they **wanted a site to search** mainly Japanese-content Web APIs / SPARQL endpoints. | [Qiita uedayou](https://qiita.com/uedayou/items/93f849e8c57733dddeeb) | 2022-02 | A | **H01-shaped** solution signal (self-built search) |
| AG-11 | RapidAPI publisher: English-speaking APIs dominate RapidAPI; **Japan-specific** APIs barely exist there. | [note.com montbranc](https://note.com/montbranc_8122/n/n690610c575bf?hl=en) | accessed 2026-11-11 | A (supply-side) | Gap on global marketplaces for JP locale data — not end-user interview |
| AG-12 | Qiita energy Advent: domestic JP energy APIs scarce for casual trial vs overseas ProgrammableWeb lists. | [Qiita satoru_higuchi](https://qiita.com/satoru_higuchi/items/98298c25f708488b578c) | ~2020 Advent | A | Domain-specific JP supply+discovery scarcity |
| AG-13 | Zenn scrap “API探し”: personal list of RapidAPI / public-apis / Qiita / ApiBank.jp. | [zenn scrap](https://zenn.dev/meimei_kr/scraps/ccd2b051451f85) | updated 2023-12-24 | A weak | Multi-hop discovery habit |
| AG-14 | Qiita 2026 free public API roundup; lists e-Stat among others. | [Qiita hashiryu_](https://qiita.com/hashiryu_/items/0fa7c0d9ed83aaa1c914) | 2026-08 context | C/A | Content substitute for a regional catalog |

### Indonesia

| ID | Claim | Source | Date | Grade | Supports / challenges |
|---|---|---|---|---|---|
| AG-15 | **Same project, enriched 2026-11-11.** Curated Indonesia gov API catalog (`suryast/indonesia-gov-apis`, also referred to in intake as indonesian-apis). README: poorly documented, change without notice, quirks not in official docs; captures production integration knowledge. Status check **2026-03-29** records working / geo-blocked / CF-bot / DNS-dead / down cohorts; warns March notes are historical and inconsistent. Civic-stack sibling notes geo-blocks, WAF vs geo distinction, proxy needs. | [indonesia-gov-apis](https://github.com/suryast/indonesia-gov-apis); [commit 1960d64](https://github.com/suryast/indonesia-gov-apis/commit/1960d643708cea2deffde7384b5c568ece1d67f8); [indonesia-civic-stack README](https://github.com/suryast/indonesia-civic-stack/blob/main/README.md) | status check 2026-03-29; accessed 2026-11-11 | **A−** (maintainer production notes) | **Product H02** (access/freshness/availability). Brief tags H02/H03/H04 → map to H02; **not** product H03 NL or H04 retention. **Not direct H01 proof.** | Same project as prior AG-15 — **no new ID**. Sibling civic-stack pages not counted separately. |
| AG-16 | `awesome-indonesian-dev-tools` points to data.go.id and payment SDK lists. | [gizipp/awesome-indonesian-dev-tools](https://github.com/gizipp/awesome-indonesian-dev-tools) | accessed 2026-11-11 | C | Supply pointers only |

### Thailand / Vietnam / Malaysia (earlier)

| ID | Claim | Source | Date | Grade | Supports / challenges |
|---|---|---|---|---|---|
| AG-17 | Thailand Data.go.th API path: register → login → token → pick API → code. | [opend.data.go.th/register_api](https://opend.data.go.th/register_api/) | accessed 2026-11-11 | A (official) | Official **supply/access** — not discovery pain |
| AG-18 | Malaysia developer.data.gov.my: find dataset id via catalogue UI; tokenless examples. | [data-catalogue](https://developer.data.gov.my/static-api/data-catalogue) | accessed 2026-11-11 | A (official) | Official supply/access |
| AG-19 | English/web search for TH/VN/MY “hard to find API” returned portals/APIs.io, not primary complaint threads. | Search notes 2026-11-11 | 2026-11-11 | — | **Unknown** for H01 |

---

## Structured case records — AG-20–AG-28 (second pass)

### AG-20 — Japan — e-Gov catalog auth clarity (hands-on)

| Field | Content |
|---|---|
| Country | Japan |
| Source URL | https://zenn.dev/neulketing/articles/aa68381bde2d7f |
| Source type | Developer technical article (hands-on curl tests) |
| Publication / observation date | **2026-11-10** (stated in article) |
| Evidence grade | **A−** — dated primary measurement; author is a tooling team (mild promotional context) |
| Actual developer task | Determine which e-Gov API catalog entries can be called with curl **without registration** |
| Exact observed difficulty | Catalog list has **no column for API-key requirement**; must open each spec. 11 information APIs tested: **8** usable without registration, **3** require authentication (e-Stat returns HTTP 200 + body auth error; EDINET/不動産 401). Some endpoints 403 under default curl UA. |
| Brief friction tags | H02 / H03 |
| Product hypotheses | **H02** (access/auth/freshness clarity). **Not product H03** (NL search). |
| Consequence / workaround | Open each API’s own docs; treat body `STATUS` not only HTTP code; set browser User-Agent where needed |
| Counter-evidence | Official [e-Gov APIカタログ](https://api-catalog.e-gov.go.jp/info/ja/top) and [metadata API guide](https://data.e-gov.go.jp/data/api_guide) **exist** and document CKAN-style metadata APIs (supply). Catalog existence ≠ clear Access field. |
| Does NOT prove | That developers cannot **find** Japanese APIs; that Asia discovery demand is validated; NL search value (H03); catalog return (H04) |

### AG-21 — Japan — jpstat / e-Stat appId confusion

| Field | Content |
|---|---|
| Country | Japan |
| Source URL | https://stackoverflow.com/questions/71977581/how-to-use-the-jpstat-package-of-r |
| Source type | Stack Overflow Q&A (primary user) |
| Publication / observation date | Asked **2022-04-23**; self-resolved **2022-04-24** |
| Evidence grade | **B** — real auth failure; thin answer; resolved next day |
| Actual developer task | Call e-Stat via R `jpstat` with an application ID |
| Exact observed difficulty | Auth failure message (アプリケーションIDを確認); confusion between website login ID and API App ID |
| Brief friction tags | H03 / H04 |
| Product hypotheses | **H02** (access/credential clarity). **Not** product H03/H04. |
| Consequence / workaround | Poster reports finding the correct ID the next day |
| Counter-evidence | e-Stat has a formal registration path; problem was credential selection, not missing catalog |
| Does NOT prove | Persistent inability to discover e-Stat; H01 Asia; lasting freshness failure |

### AG-15 (update) — Indonesia — production integration notes *(same project; not a new ID)*

See table row AG-15 above. Intake item “indonesian-apis / last checked 2026-03-29” is treated as **enrichment of AG-15**, not AG-22+. Grade set to **A−**. Product **H02** only for brief H02/H03/H04 tags.

### AG-22 — Hong Kong — open-data formats / docs notes

| Field | Content |
|---|---|
| Country | Hong Kong |
| Source URL | https://github.com/hkgos/hong-kong-open-data/blob/master/data-gov-hk.md (repo https://github.com/hkgos/hong-kong-open-data) |
| Source type | Community maintainer notes |
| Publication / observation date | **Unknown exact note date**; repo last push **2018-06-04** |
| Evidence grade | **B** — concrete observations; **stale**; source date not confirmed beyond repo activity |
| Actual developer task | Use data.gov.hk open data in applications |
| Exact observed difficulty | Inconsistent formats (PDF/XML/XLS/JSON…); many **static** files; incomplete docs; only some have updating APIs |
| Brief friction tags | H02 / H04 |
| Product hypotheses | **H02**. **Not** product H04 retention. |
| Consequence / workaround | Community collection / samples (todo list largely unfinished) |
| Counter-evidence | Official [CKAN API Development Guide](https://data.gov.hk/en/help/ckan-api-development-guide) documents package_list / package_show (supply/access). |
| Does NOT prove | Current 2026 portal quality; H01 discovery demand |

### AG-23 — Hong Kong — SuperPriceWatchdog historical API gaps

| Field | Content |
|---|---|
| Country | Hong Kong |
| Source URL | https://github.com/Jack-cky/SuperPriceWatchdog/blob/main/KNOWN_ISSUES.md |
| Source type | Production project known-issues (integrator) |
| Publication / observation date | Feedback submitted **2025-05-11** (Ref 1746966652-A-GG748); file accessed 2026-11-11 |
| Evidence grade | **A−** — dated production issue + official feedback; single product |
| Actual developer task | Daily supermarket price pipeline via DATA.GOV.HK historical archive |
| Exact observed difficulty | Historical API missing days/files; after feedback, data available only via a **different undocumented alternate endpoint** |
| Brief friction tags | H02 / H04 |
| Product hypotheses | **H02** (access/docs/freshness). **Not** product H04. |
| Consequence / workaround | Disable price alerts when upstream missing; log incomplete dates; use alternate endpoint once found |
| Counter-evidence | Official [API Specification](https://data.gov.hk/en/help/api-spec) documents historical-archive endpoints (list/versions/get-file) — supply exists; undocumented alternate remains a clarity gap |
| Does NOT prove | Users cannot discover Price Watch dataset; general H01 |

### AG-24 — Singapore — yuhui/datagovsg client churn

| Field | Content |
|---|---|
| Country | Singapore |
| Source URL | https://github.com/yuhui/datagovsg |
| Source type | Unofficial client library README |
| Publication / observation date | **Unknown** (publication date not confirmed); accessed 2026-11-11 |
| Evidence grade | **B** — documents API surface change; not a dated user complaint |
| Actual developer task | Wrap Data.gov.sg APIs in Python clients |
| Exact observed difficulty | Breaking changes v1.x; **Ckan client removed** because Data.gov.sg **no longer provides CKAN endpoints** |
| Brief friction tags | H04 |
| Product hypotheses | **H02** (freshness / endpoint availability). **Not** product H04 retention. |
| Consequence / workaround | Split clients (Economy/Environment/Housing/Transport); drop Ckan |
| Counter-evidence | Official [API overview](https://guide.data.gov.sg/developer-guide/api-overview): Real-Time + Collection/Dataset APIs; key optional for testing, recommended for production |
| Does NOT prove | Discovery pain (H01); that no SG APIs exist |

### AG-25 — Thailand — thai-open-data-mcp (solution signal)

| Field | Content |
|---|---|
| Country | Thailand |
| Source URL | https://github.com/sarapab-th/thai-open-data-mcp |
| Source type | Maintainer MCP / mirror project |
| Publication / observation date | Hosted endpoint paused **July 2026** (README status); repo created 2026-07-07 |
| Evidence grade | **B** — solution signal; pause is factual; **not user demand proof** |
| Actual developer task | Let AI assistants search data.go.th in Thai/English |
| Exact observed difficulty | Hosted endpoint paused pending contact with DGA; self-host still available |
| Brief friction tags | H01-shaped / H02 |
| Product hypotheses | **Weak H01-shaped** (built discovery wrapper) + **H02** (access/hosting friction). **Not proof of H01 demand.** |
| Consequence / workaround | Self-host; await DGA outreach |
| Counter-evidence | Official registration portal still exists (AG-17 / OFF-TH) |
| Does NOT prove | Thai developers cannot find data.go.th; Experiment 1 success |

### AG-26 — Thailand — TH-MCP free API audit

| Field | Content |
|---|---|
| Country | Thailand |
| Source URL | https://github.com/Thinaakar/TH-MCP/blob/main/THAILAND_FREE_APIS.md (overview https://glama.ai/mcp/servers/Thinaakar/TH-MCP) |
| Source type | Maintainer free-API audit for MCP tools |
| Publication / observation date | Accessed 2026-11-11 (file undated in fetch) |
| Evidence grade | **B** — concrete audit table; maintainer solution framing |
| Actual developer task | Ship no-key Thailand MCP tools; decide which feeds are honest public JSON |
| Exact observed difficulty | `data.go.th` **often WAF 403**; uses HDX `groups:tha` as **live fallback**; many “claimed APIs” rejected (keyed TMD/DGA, HTML portals, invented paths); Air4Thai old path 404 |
| Brief friction tags | H02 / H03 / H04 |
| Product hypotheses | **H02**. **Not** product H03 NL or H04 retention. |
| Consequence / workaround | Fallback catalogs (HDX); Open-Meteo instead of TMD; reject keyed/HTML sources |
| Counter-evidence | data.go.th CKAN base still listed; registration APIs exist for keyed sources |
| Does NOT prove | H01 user demand; that no Thai open data exists |

### AG-27 — Vietnam — awesome-vietnam-open-data status snapshot

| Field | Content |
|---|---|
| Country | Vietnam |
| Source URL | https://pnnnhan99.github.io/awesome-vietnam-open-data/ |
| Source type | Community curated list with automated status |
| Publication / observation date | Page “Last Updated” observed **2026-11-11** on access (intake cited **2026-10-04** — treat as prior snapshot; record both) |
| Evidence grade | **B−** — small list (7); uncertain source quality; 2 of 2 “alive” entries are **global** (Open-Meteo, randomuser.me), not VN gov |
| Actual developer task | Find free public APIs for Vietnamese market use |
| Exact observed difficulty | Snapshot: **7** listed, **2 alive / 5 dead**; dead includes local provinces, VNPost, GSO-like URL, VietQR, SJC scrape |
| Brief friction tags | H02 / H04 |
| Product hypotheses | **H02** (availability/freshness of listed endpoints). **Not** product H04. |
| Consequence / workaround | Nightly status badges; contributors via PR |
| Counter-evidence | Broader VN directories exist (e.g. ByLiem VN API directory — **not** treated as official gov portal evidence). No verified official VN national open-data API portal added this pass. |
| Does NOT prove | Country-wide VN API availability rate; H01 discovery demand |

### AG-28 — Malaysia — datagovmy-ai docs assistant

| Field | Content |
|---|---|
| Country | Malaysia |
| Source URL | https://github.com/data-gov-my/datagovmy-ai |
| Source type | Official public-sector experimental AI docs assistant |
| Publication / observation date | Repo copyright 2024; accessed 2026-11-11 (feature dates otherwise unknown) |
| Evidence grade | **B** — official known-limitations; experimental product |
| Actual developer task | Get started with data.gov.my Open API via RAG documentation assistant |
| Exact observed difficulty | Docs assistant exists because docs navigation is non-trivial; known limitation: **Bahasa Malaysia** queries often sound more like Bahasa Indonesia |
| Brief friction tags | H02 / H04 + indirect H01 |
| Product hypotheses | **H02** (docs/access clarity). **Indirect H01-shaped** (docs hard enough to warrant AI helper) — **not** proven discovery demand. **Not** product H04. |
| Consequence / workaround | Use AI helper on docs site; prefer EN if BM quality insufficient |
| Counter-evidence | Official [Quickstart](https://developer.data.gov.my/quickstart): **no API token**; base `https://api.data.gov.my`; [Data Catalogue](https://developer.data.gov.my/static-api/data-catalogue) documents `id` discovery via UI |
| Does NOT prove | Malaysians cannot find the Open API; H01 Asia validated |

---

## Official supply / access counter-evidence (not user pain)

| ID | Portal | URL | What it shows | Use |
|---|---|---|---|---|
| OFF-JP | e-Gov APIカタログ + metadata API guide | https://api-catalog.e-gov.go.jp/info/ja/top · https://data.e-gov.go.jp/data/api_guide | Catalogued admin APIs; CKAN-like metadata API documented | Supply/access exists; does **not** prove H01 |
| OFF-HK | DATA.GOV.HK CKAN guide + API spec | https://data.gov.hk/en/help/ckan-api-development-guide · https://data.gov.hk/en/help/api-spec | Metadata + historical-archive APIs documented | Supply/access |
| OFF-SG | data.gov.sg API overview | https://guide.data.gov.sg/developer-guide/api-overview | Real-time + collection/dataset APIs; key optional for testing | Supply/access; nuances AG-03/AG-24 |
| OFF-MY | Quickstart + Data Catalogue | https://developer.data.gov.my/quickstart · https://developer.data.gov.my/static-api/data-catalogue | Tokenless Open API; catalogue `id` via UI | Supply/access; nuances AG-28 |
| OFF-TH | Register API (already AG-17) | https://opend.data.go.th/register_api/ | Token registration path | Supply/access only |
| OFF-VN | — | — | **Not added** this pass — no independently verified national portal evidence beyond community lists |

---

## Rejected / downgraded / merged this pass

| Item | Disposition |
|---|---|
| Intake “indonesian-apis” as new case | **Merged into AG-15** (same `indonesia-gov-apis` project). No new ID. |
| indonesia-civic-stack geo-block tables | Supporting appendix to AG-15 only — **not** independent case |
| mcp-open-data-hk / errchh pages as new HK demand | Remain **AG-08** Grade C solution signal — not re-counted |
| TH/VN official portals as new pain | Not inferred; TH register already AG-17; VN official not verified |
| ByLiem VN directory as H01 proof | **Rejected** as demand evidence (competitor/community supply) |
| Mapping brief H03/H04 → product H03/H04 | **Rejected** — would collide with NL search / retention hypotheses |

---

## Interim Gap Closure verdict

1. **H01 Asia remains unproven.** Direction A (D-020) stays a **working strategic choice only**.  
2. **General evaluation / access / integration / freshness friction has support** (AG-15 A−, AG-20 A−, AG-23 A−, AG-26 B, AG-04, AG-07 partial). Do **not** inflate into discovery demand.  
3. **Solution signals** (AG-10, AG-25, AG-26, AG-28) show maintainers building wrappers/MCP/RAG — **not** Experiment 1 results.  
4. **Official portals** (OFF-*) demonstrate supply and documented access paths; they counter “nothing exists,” not “nothing is hard.”  
5. **TH / VN / MY primary user-pain threads** remain thin; AG-27 is a weak availability snapshot, not country-wide stats.  
6. Experiment 1 still required **eventually** for behavioural product proof; bars unchanged. Under **D-024** it is deferred (not cancelled). Evidence-led alternatives research may proceed now; it does **not** replace Experiment 1.

## Experiment 1 sharpening (bars unchanged)

- Task: last need for data/API in **JP / HK / SG / ID / TH / VN / MY**.  
- Separate codes: no candidate / access blocked / coverage·licence unclear / docs·freshness failed / success without KnowTheShape.  
- Ask whether national portals, GitHub lists, RapidAPI, APIs.io, partner programs were tried.
