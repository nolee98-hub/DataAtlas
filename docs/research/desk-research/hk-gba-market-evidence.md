# Hong Kong and Greater Bay Area — secondary market evidence

**Filed:** 2026-11-11  
**Kind:** desk research for D-023. Not a survey run by this project. Not an Experiment 1 session.  
**Completed task sessions remain 0/10.**  
**H01 status:** still untested by interviews.

This note uses three kinds of public material: an official usage file that was summed here, a 2021 public-opinion survey, and nearby-city statistics and research. It does not invent respondents.

## Result

Hong Kong already has very large open-data traffic. That traffic is mostly a few real-time transport feeds. The one published survey says people are less satisfied with *finding* data than with the data itself, and that the one-stop portal is not their main path. Neither fact shows that a builder will use, or pay for, a new access layer.

## 1. Official usage, calculated from the file

Source file, read 2026-11-11: [open-data-usage-statistics-en.json](https://resource.data.one.gov.hk/opendata/usage-statistics/open-data-usage-statistics-en.json). Period in the file: **2025-01-01 to 2025-12-31**. 119 providers. Each row has `Provider` and `Download Statistics`.

| Treatment | Result |
|---|---|
| Providers with a positive count | 99 |
| Providers with `-1` | 20. The data dictionary was not readable in this pass, so `-1` was left out of the sum. It was not treated as zero |
| Sum of positive counts | **97,006,350,600** |

Largest positive counts:

| Provider | Download statistics | Share of the positive sum |
|---|---:|---:|
| Transport Department | 40,949,913,500 | 42.2% |
| Citybus Limited | 22,758,751,000 | 23.5% |
| Lands Department | 9,077,049,500 | 9.4% |
| Hong Kong Observatory | 8,284,542,400 | 8.5% |
| New Lantao Bus Company (1973) Limited | 6,002,981,500 | 6.2% |
| MTR Corporation Limited | 4,812,420,300 | 5.0% |
| Digital Policy Office | 4,738,856,300 | 4.9% |
| Census and Statistics Department | 2,663,700 | under 0.01% |

Four transport operators (Transport Department, Citybus, New Lantao Bus, MTR) are **76.8%** of the positive sum. A government slide names the same kind of data as popular: real-time public-transport arrival, weather, and digital maps ([DPO, February 2025](https://www.digitalpolicy.gov.hk/en/news/speeches/2025/02/doc/sp_20250204.pdf)).

**Finding:** the headline download number is machine traffic on a handful of live feeds. It is not a count of people browsing a catalogue, and it is not a count of district, census, or property use. Census downloads in this file are a rounding error next to bus arrival calls.

**Unresolved:** a January 2026 DPO slide, as extracted from [sp_20260130_1.pdf](https://www.digitalpolicy.gov.hk/tc/news/speeches/2026/01/doc/sp_20260130_1.pdf), shows a 2025 bar of **85** under “下載（十億）”. This file sums to **97.0 billion**. Both are official-looking. They were not forced into one number. The slide text also states, as of December 2025, **5,700+** datasets and **110** organisations. A February 2025 slide states, as of January 2025, **5,500+** datasets, **2,400+** APIs, and **110+** providers. CKAN `package_search` on 2026-11-11 returned **3,885** packages. “Dataset” on a slide and “package” in CKAN are not yet shown to be the same unit.

A September 2024 speech states **5,400+** free datasets and **54 billion** downloads in 2023, and says CSDI then offered **900+** spatial datasets from **60+** departments ([speech](https://www.digitalpolicy.gov.hk/tc/news/speeches/2024/09/sp_20240913_2.html)). The later CSDI page’s “1,100+” figure is a different date. Do not merge these into one catalogue size.

## 2. The only public-opinion survey found

Internet Society Hong Kong commissioned the Hong Kong Public Opinion Research Institute. Fieldwork **29 March–19 April 2021**. Report: [數據以人為本](https://dsps.ssc.cuhk.edu.hk/site/assets/files/1617/hong-kong-peoples-view-on-open-data-survey_full-report-chi.pdf). Press note: [ISOC HK, 10 July 2021](https://opendata.isoc.hk/updates/press-release-hong-kong-open-data-index-survey-finds-people-less-satisfied-with-the-process-of-finding-public-data-internet-society-hong-kong-recommends-a-demand-driven-approach-for-the-government-to-release-data).

| Design fact | What the report says |
|---|---|
| Returns | 3,343 valid panel questionnaires, plus 106 from ISOC activities |
| Public figures | Weighted panel subsample of **482**. The report treats this as the citizen view |
| IT figures | **667** people who work in IT or studied it. Unweighted. The report says this is their own view, not the IT industry |

Statements taken from the report prose and the press note, not from a misaligned chart:

- About one in five of the public had copied, downloaded, or exported open data in the past year. **32%** of the IT subsample said they had obtained and used it.
- About half the public had never heard the term “open data”. The press note separately says **99%** had viewed some public data online. Those are different questions.
- Among people who used open data, the one-stop portal (資料一線通) was the **least** used channel for the public. For the IT subsample it ranked third, behind utility and department sites. IT awareness of open data was **79%**, and **13%** of that subsample said they fetched data at least daily.
- About **70%** of public open-data users got most of what they needed. About **3%** found nothing. **1%** of the IT subsample found nothing.
- Satisfaction with the **search process** was about **two in five**. Satisfaction with the data obtained was about **one in half**. Explicit dissatisfaction was about **3%**. The IT subsample was also less satisfied with the process than with the data.
- The shared gaps were update timeliness and granularity. The IT subsample also rated machine-readable form, historical data, and clear description as important and under-delivered.
- Housing ranked about 4th in what people wanted and about 14th in what they used. Land or maps ranked about 7th wanted and about 17th used.

**What this supports:** a search-and-fitness problem, of the kind H02 is about, among people who already look for public data. The portal is not where most of them look.

**What this does not support:** demand for KnowTheShape, willingness to pay, or a 2026 builder workflow. The IT group is not a sample of developers with a live integration task. The fieldwork is five years old. No question asked anyone to pay.

## 3. Nearby mainland evidence

These markets are not Hong Kong. Mainland public data often sits under a different legal idea (authorised operation as well as open download). Use them as neighbouring supply-and-use texture only.

### Shenzhen — official counts

The 2024 government information report says the city opened **more than 3,900** public datasets and **nearly 2.858 billion** records ([report](https://www.sz.gov.cn/cn/xxgk/ndxxgkbg/content/post_12063452.html)).

The open-data site’s 2024 website annual form, as retrieved on 2026-11-11, states **1,254,033** independent users, **41,471,750** visits, **4,065** catalogues, and **2.82 billion+** records ([form](https://opendata.sz.gov.cn/files/app-research-report/%E6%94%BF%E5%BA%9C%E7%BD%91%E7%AB%992024%E5%B9%B4%E5%BA%A6%E5%B7%A5%E4%BD%9C%E6%8A%A5%E8%A1%A8.pdf)). A registered-user cell in that form reads **158,139**. This pass did not re-parse the PDF text layer locally, so that cell is cited from the retrieved form text.

Traffic and catalogue size show a used portal. They do not show that those users want a third-party AI access layer, or that they would pay.

### Guangdong cities — many datasets, many with no downloads

Southern Metropolis Data Institute, article dated **16 April 2025**, counted “开放广东” city datasets as of **15 March 2025** ([article](https://news.qq.com/rain/a/20250416A02WAN00)). Reported, not re-counted here:

- 21 cities: **97,320** datasets.
- **14,182** datasets (14.6%) had zero downloads. Nineteen cities had at least one.
- Maoming and Zhuhai were reported above 50% zero-download.
- Guangzhou and Shenzhen were reported with no zero-download rows on that provincial platform, and with their own city portals (the article gives 2,436 and 4,391 datasets).
- **35.9%** of the city datasets had a modification in 2024 or 2025. CSV was reported for **36.2%**.

Fudan researcher Zheng Lei, quoted in that article, treats zero downloads as a supply-demand mismatch: data people need may be closed, and data that is open may not be what they need. That is an expert reading of platform counters, not a user interview.

### Greater Bay Area — research, not a customer study

The 2022 Fudan Bay Area report abstract says all 9 mainland cities plus Hong Kong and Macao had a portal, and that Shenzhen and Hong Kong scored highest overall. Hong Kong led on readiness and the utilisation layer; Shenzhen led on the platform layer and the utilisation layer ([abstract](https://www.ydylcn.com/skwx_ydyl/initDatabaseDetail?contentId=11311114&contentType=literature&siteId=1)). “Utilisation” in that index is an expert score. The chapter was not re-scored here. It is not willingness to pay.

A 2024 Macao policy paper describes the three jurisdictions as publishing data separately, without one catalogue or one standard, so cross-border reuse stays hard ([paper](https://www.safp.gov.mo/static/2024/11/07/baffa357-3ee7-41a5-b217-2f5b55ce41b2.pdf)). That is a governance finding.

In January 2026 Guangdong’s data bureau asked the public, firms, and developers to submit what data they need, including gaps and preferred access ([notice](https://www.cagd.gov.cn/v/2026/01/8485.html)). The window ran to 31 January 2026. This pass did not find published results. The notice itself shows that official demand is still being collected, not already known.

## 4. Discussions this pass did not treat as new demand

A search for recent complaints that `data.gov.hk` is hard to find or use returned the 2018 community notes already filed as AG-22, plus agent wrappers (`mcp-open-data-hk`, `errchh/hk-open-data`). Those wrappers show that someone built a client. They do not show that customers are waiting, or that they would pay. No new 2025–2026 Hong Kong or Shenzhen thread of builders stuck on discovery was verified in this pass. Absence of a thread is not proof that the pain is gone.

## 5. What the three research tracks may take from this

| Track | Allowed use of this note |
|---|---|
| 01 Coverage | Sample high-traffic feeds and low-traffic tables separately. A random draw of 3,885 packages will not describe the traffic. Terms and structure still have to be read per resource |
| 02 Integration | The volume split matches the paper architecture: real-time feeds are a different object from statistical tables, files, and map services. Still paper only |
| 03 Product value | No increment. The survey is the closest demand-side evidence, and it is 2021, unpaid, and not a task test. Experiment 1 stays **0/10** |

## Grade

| Material | Grade | Because |
|---|---|---|
| 2025 usage JSON sum | A | File retrieved and added here |
| DPO slide totals | A for the words on the slides | Slide “dataset” and CKAN “package” still unmatched. 85 billion and 97.0 billion still unmatched |
| ISOC / HKPORI 2021 | B | Method and sample are stated. Old. IT subsample not representative |
| Shenzhen official counts | A for the cited sentences | PDF table cell for registered users is less clean |
| Southern Metropolis counts | B | Method and date stated. Not re-counted here |
| Fudan and Macao papers | B as research | Expert or legal analysis, not buyers |
| Agent wrappers and old GitHub notes | C | Solution signals already on file |
