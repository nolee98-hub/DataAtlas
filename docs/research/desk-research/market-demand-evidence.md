# WS1 — Market demand evidence

**Updated:** 2026-11-11  
**Status:** First pass done. **Asia Gap Closure second pass filed** — see [ws1-asia-gap-closure.md](./ws1-asia-gap-closure.md) (AG-01–AG-28). Global sample: **24** MD IDs. Asia/SEA H01 still **not proven**.  
**Access date for web reads:** 2026-11-11 unless a row says otherwise.  
**Purpose:** Evidence preparation for Experiment 1. Not interview results. Not Phase 1 approval.  
**Strategy context:** Direction A (D-020) is the working hypothesis; this file must not treat strategy as validation.

## Scope of this workstream

Collect **external** signals that developers struggle to **find or evaluate** APIs/data sources (especially public / third-party), including docs/auth/trust friction that blocks shortlist decisions.

**Primary hypothesis under test with desk research:** H01 (and supporting texture for H02).  
**Direction A test:** Prove builders struggle with **local/regional** Asia/SEA sources — not that such APIs exist.  
**Not claiming:** Asia/SEA-specific demand is proven.

## Case log

### Survey / industry (Grade B)

| ID | Claim (factual summary) | Source | Published | Market | Grade | Supports / challenges | Limitations |
|---|---|---|---|---|---|---|---|
| MD-01 | Postman 2025 survey: based on responses from more than 5,700 developers, architects, and executives worldwide. | [postman.com/state-of-api/2025](https://www.postman.com/state-of-api/2025/) | 2025 (report edition) | Global | B | Context only — sample size | Vendor survey; questions/denominators need care when quoting % |
| MD-02 | Postman/blog and report narrative: **34%** report inability/difficulty finding APIs that **already exist inside their own organizations**; **55%** struggle with inconsistent documentation. Nordic APIs notes this as **internal** consumption. | [Postman Accredited Seller post](https://blog.postman.com/announcing-the-postman-accredited-seller-our-first-global-partner-sales-accreditation/); [Nordic APIs deep dive](https://nordicapis.com/a-deep-dive-into-the-state-of-the-api-2025/); report chapter “Broken collaboration” on [postman-web.com/state-of-api/2025](https://www.postman-web.com/state-of-api/2025/) | 2025 | Global / org-internal | B | **Challenges naive use for H01 Asia-external.** Supports that *discovery/docs friction exists* in API work generally | **Internal ≠ public Asia API marketplace.** Do not cite 34% as KnowTheShape demand proof |

### Primary user discussion — discovery / trust (Grade A as reported behaviour)

| ID | Claim (concise) | Source | Date | Market | Grade | Hypotheses | Limitations |
|---|---|---|---|---|---|---|---|
| MD-03 | Builder states every project they lose ~1 hour finding a decent API; Google is SEO-heavy; RapidAPI browse full of abandoned projects; Public APIs GitHub outdated; none show stability/billing risk. Built Apifinder for plain-English search. | [r/indiebiz](https://www.reddit.com/r/indiebiz/comments/1tb50rt/a_search_engine_for_apis/) | 2026-05-12 | Global / indie | A (self-report) | H01 (general), H02 (trust/freshness), H03 (NL intent — claimed need) | Single founder; self-promotion; not Asia-specific |
| MD-04 | Commenter: stitching SaaS ideas burns evenings on RapidAPI + GitHub; later maintainer gone or pricing changed; wants last-commit, uptime, docs change rate, auth pain, rate limits, error handling in one place. | Same thread as MD-03 | 2026-05-12 | Global | A | H02 | Anecdote |
| MD-05 | Commenter: developers need confidence the API won’t randomly die more than “more APIs”. | Same thread as MD-03 | 2026-05-12 | Global | A | H02 | Short opinion |
| MD-06 | AskProgramming: looking for a dedicated API search (“weather” → list + docs URL); aware of marketplaces but wants simple discovery. | [r/AskProgramming](https://www.reddit.com/r/AskProgramming/comments/1k8b236/a_question_about_api_discovery/) | 2025-04-26 | Global | A | H01 (general discovery job) | Low score thread; mixed replies that marketplaces already exist |
| MD-07 | Reply: RapidAPI used to be go-to; Nokia acquisition / changes create uncertainty. | Same as MD-06 | 2025-04-26 | Global | A | Challenges “RapidAPI solves discovery” | Opinion |
| MD-08 | Builder ships findapis.com after noting Free APIs GitHub list lacks active maintainers (their claim). Commenter asks how list is collected and maintained. | [r/webdev](https://www.reddit.com/r/webdev/comments/1r4iosh/i_built_an_api_directory_with_2400_apis_looking/) | 2026-02-14 | Global | A | H01; maintenance risk of directories | Self-promo; maintainer claim needs independent check (see MD-14) |
| MD-09 | findanapi.com launch: searchable public APIs + live test + comparison of auth/pricing/uptime; intent search marketed. | [r/prettyusefulwebsites](https://www.reddit.com/r/prettyusefulwebsites/comments/1twpaii/i_built_a_site_where_you_can_search_3770_public/) | 2026-06-04 | Global | C/A mix | Shows repeated directory attempts (demand hypothesis); features Grade C | Catalog counts are author claims |
| MD-10 | Intern sourcing external data for insurance: hard without paid data packages; government data sometimes no API or wrong scope; asks for available APIs vs scrape. | Same thread as MD-09 | 2026-06-15 | Unclear / US-leaning context | A | H01 (find usable source); access/licensing friction | Not Asia-labelled |
| MD-11 | No public API / terrible docs: hours reverse-engineering network calls; silent auth failures. | [r/webdev](https://www.reddit.com/r/webdev/comments/1s7d5sc/how_are_you_guys_dealing_with_apps_that_have_no/) | 2026-03-30 | Global | A | Adjacent to H02 (docs/access), not “directory missing” | Problem is missing/undocumented API, not catalog UX |

### Marketplace evaluation quality (Grade A discussion / Grade C product)

| ID | Claim | Source | Date | Grade | Hypotheses | Limitations |
|---|---|---|---|---|---|---|
| MD-12 | Provider report: RapidAPI ranking driven by subscriber count; little promotion for newcomers; hard to justify fee. Comment: catalog includes abandoned low-quality APIs that hurt perception; docs DX limited. | [r/SaaS](https://www.reddit.com/r/SaaS/comments/1i15mrr/weekly_monetization_report_for_my_service_on/) | 2025-01 | Global | Challenges “marketplace = solved discovery”; supports evaluation/quality pain | Provider-side lens; Nadles commenter has commercial interest |
| MD-13 | RapidAPI marketplace fee update to **25%** cited from email (from 15 Nov 2025); consumer bandwidth fee also complained about. | [r/SaaS](https://www.reddit.com/r/SaaS/comments/1oq0kgl/rapidapi_just_raised_their_marketplace_fee_to_25/) | 2025-11-06 | Global | Supply/monetisation context for H05 indirect | Fee figure is user-reported email; verify on official Rapid docs before external claims |
| MD-14 | SourceFeed analysis: public-apis GitHub became commercial billboard under APILayer; multi-year merge drought; link rot risk; forks exist. | [sourcefeed.dev](https://sourcefeed.dev/a/githubs-favorite-api-list-is-a-billboard-now) | Accessed 2026-11-11 (article undated in fetch) | Global | H01/H02 — list != trustworthy/fresh catalog | Secondary journalism; verify PR/history if citing numbers externally |
| MD-15 | Community fork notice: original maintainers displaced; PRs unmerged; continuation projects exist. | [BEKO2210 FORK_NOTICE](https://github.com/BEKO2210/API_directory/blob/main/FORK_NOTICE.md); GitHub issue trail referenced as public-apis#3104 | Accessed 2026-11-11 | Global | Same as MD-14 | Fork maintainers are interested parties |

### Asia / SEA (still thin)

| ID | Claim | Source | Date | Grade | Hypotheses | Limitations |
|---|---|---|---|---|---|---|
| MD-16 | Official Malaysia Open API exists (tokenless base `api.data.gov.my`) with docs/quickstart — discovery of **this** portal is still a separate problem from whether the API works. | [developer.data.gov.my/quickstart](https://developer.data.gov.my/quickstart) | Accessed 2026-11-11 | MY | Supply exists (WS3); does **not** prove H01 pain | Official docs = Grade A for existence, not for discovery difficulty |
| MD-17 | Third-party Malaysia open-data directory indexes resources and exposes search API/MCP; explicitly does not proxy publisher data (BYOK-like). | [data.stratum.my/api](https://data.stratum.my/api) | Accessed 2026-11-11 | MY | C/A — alternative regional index exists | Not user pain evidence |
| MD-18 | GovAPI Atlas indexes government APIs by country (includes Singapore, Taiwan, Japan editions among others); warns weekly refresh and to check portal before building. | [govapiatlas.com](https://govapiatlas.com/) | Accessed 2026-11-11 | Multi | C — regional discovery substitutes exist | Vendor/project site; counts not audited here |

### Additional primary discussions (Grade A / mixed)

| ID | Claim (concise) | Source | Date | Market | Grade | Hypotheses | Limitations |
|---|---|---|---|---|---|---|---|
| MD-19 | Builders created ApiVault after having trouble finding an API for a project; open directory of public APIs. Later commenter sought alternatives because GitHub public-api lists felt outdated. | [r/webdev ApiVault](https://www.reddit.com/r/webdev/comments/132kmcb/a_friend_and_i_were_having_issues_looking_for_an/) | 2023-04-29 (post); 2023-11 comment | Global | A | H01 (general discovery friction → build directory) | Self-promo launch; 2023; not Asia |
| MD-20 | High-engagement “best free APIs” thread: responders point people to directories (`public-apis`, `publicapis.io`, `freepublicapis.com` with claimed daily uptime tests) rather than a single known catalog. | [r/webdev](https://www.reddit.com/r/webdev/comments/1lzeu95/best_freetouse_apis_youve_ever_came_across/) | 2025-07-14 | Global | A | H01 (discovery via lists); H02 (care that APIs still work) | Recommendation thread, not timed task study |
| MD-21 | Marketplace operator states the common loop: find API → sign up → get key → configure → discover it is wrong for the job. Ships live demos + MCP server directory to cut that friction. Commenter: live demo useful; asks for better search; unclear what MCP is. | [r/webdev juheapi](https://www.reddit.com/r/webdev/comments/1mftlsb/added_live_demos_to_my_api_site_so_you_can_test/) | 2025-08-02 | Global | A (pain claim) / C (product) | H01/H02 evaluation loop; H06/H07 **weak** (MCP listed, one reader confused) | Vendor post; fetch of full page timed out — quotes from search extract; re-verify before external citation |
| MD-22 | HN discussion of Micro APIs: publisher who used RapidAPI as publisher & consumer prefers curated model; RapidAPI “feels like a free for all” / list of random services vs cohesive curated set. | [news.ycombinator.com/item?id=27619015](https://news.ycombinator.com/item?id=27619015) | 2021-06-24 | Global | A | Challenges “marketplace solved evaluation” | Older; commenter had commercial API |

### Asia / SEA search outcome (negative finding)

| ID | Claim | Source | Date | Grade | Hypotheses | Limitations |
|---|---|---|---|---|---|---|
| MD-23 | English web search for SEA/Singapore/Indonesia/Malaysia “API discovery / hard to find / directory” surfaced **APIs.io regional catalog pages** (e.g. SEA: 353 providers / 700 APIs stated; mapping = HQ/tag signals, not markets served) — **not** primary developer threads describing Asia discovery pain. | [apis.io/regions/southeast-asia](https://apis.io/regions/southeast-asia/); [coverage post](https://apis.io/2026/07/26/api-coverage-across-southeast-asia/) | Accessed 2026-11-11; coverage post dated 2026-07-26 | C (competitor supply) + **D avoided as demand** | Challenges “no SEA directory exists”; **does not support H01 Asia pain by itself** | Competitor self-description; counts not re-audited here (WS2/WS3) |
| MD-24 | Prior in-repo Asia online note already concluded English public talk of Asia API discovery difficulty is weak; APIs.io already indexes SEA. | [online-tool-directory-asia-2026-11-08.md](../online-tool-directory-asia-2026-11-08.md) | 2026-11-08 | Secondary synthesis | Same as MD-23 | Not primary interviews |

*(MD-16–18 remain supply existence, not demand pain.)*

## Interim conclusions (WS1 + Gap Closure start)

1. **There is Grade A public discussion** that finding and *trusting* third-party APIs is painful globally. That is **not** Asia-proof.  
2. **Postman 34% / 55%** = mainly **internal** — invalid as H01 Asia-external proof.  
3. **Directories are crowded**; pain and substitutes coexist.  
4. **Asia Gap Closure (AG-01–AG-19):** strongest threads are JP local-API search/build (AG-10–13), ID gov API breakage/verification (AG-15), HK hidden gov API (AG-07), SG ride-hailing seek + partner gates (AG-01–02). TH/VN/MY primary complaint threads still **unknown** under English search.  
5. **Do not** cite APIs.io / open-data portals as demand proof. Hold WS2–WS4.

## What Experiment 1 should ask next (bars unchanged)

- Separate “couldn’t find any source” from “found sources but couldn’t evaluate Access/license/freshness”.  
- Ask explicitly about Asia/SEA last task.  
- Ask whether RapidAPI / Postman Network / APIs.io / GitHub lists were tried and what failed.  
- Keep watching Access/coverage/freshness behaviour for H02.  
- Optional probe: whether signup-before-fit or “API died / pricing changed” was the last failure mode.
