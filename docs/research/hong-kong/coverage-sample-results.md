# Coverage sample results — 40 resources

**Test date:** 2026-11-11  
**Design:** [coverage-sample-design.md](./coverage-sample-design.md)  
**Kind:** Track 01 supply evidence. Not Experiment 1. Not demand.

## Rates (n = 40 rows)

| Indicator | Hits | Rate |
|---|---:|---:|
| Official-catalogue independent discovery | 40 | **100%** |
| URL content read | 34 | **85%** |
| Structure understood | 34 | **85%** |
| Terms understood | 39 | **97.5%** |

Terms hit means an official page was read and reuse was classed as allowed, restricted, or still ambiguous **after that reading**. The page used for almost every DATA.GOV.HK-listed row is https://data.gov.hk/en/terms-and-conditions (read 2026-11-11). That page allows browse, download, distribute, reproduce, hyperlink, and print for commercial and non-commercial use if the user identifies the source, acknowledges IP ownership, indemnifies, and attributes. Class for those rows: **allowed with conditions**. DL-05 (CSDI CSW) had no CSDI terms page found this pass → terms miss.

## Split by draw

| Draw | n | Discovery | Content | Structure | Terms |
|---|---:|---:|---:|---:|---:|
| High-traffic (HT) | 20 | 20/20 | 17/20 | 17/20 | 20/20 |
| Stratified (ST) | 15 | 15/15 | 12/15 | 12/15 | 15/15 |
| DistrictLens (DL) | 5 | 5/5 | 5/5 | 5/5 | 4/5 |

Transport-heavy high-traffic rows mostly succeed on content. Stratified misses are portal HTML stand-ins and one Excel link that returned HTML. DistrictLens content and structure all hit; terms miss only on CSW.

## Row results

Legend: Y = hit, N = miss. Discovery is Y for every row (DATA.GOV.HK package or documented CSDI endpoint).

| ID | Content | Structure | Terms | Notes |
|---|---|---|---|---|
| HT-01 | Y | Y | Y | CSV header includes District, road, lat/long |
| HT-02 | Y | Y | Y | XML `segment_speed_list` start |
| HT-03 | Y | Y | Y | OLE/XLS binary |
| HT-04 | Y | Y | Y | Citybus company JSON |
| HT-05 | Y | Y | Y | Citybus route JSON (large; start verified) |
| HT-06 | Y | Y | Y | NLB route list JSON |
| HT-07 | Y | Y | Y | Bare URL returns JSON error NT-301 needing line/station. Follow-up with `line=AEL&sta=HOK` returned schedule fields (dest, plat, time) |
| HT-08 | Y | Y | Y | MTR lines/stations CSV |
| HT-09 | Y | Y | Y | Current weather RSS |
| HT-10 | Y | Y | Y | Local forecast RSS |
| HT-11 | Y | Y | Y | Tropical cyclone CSV |
| HT-12 | Y | Y | Y | Lands sale XLSX |
| HT-13 | N | N | Y | CSDI geoportal HTML only — not a data file |
| HT-14 | Y | Y | Y | AQHI RSS |
| HT-15 | Y | Y | Y | Marine water CSV |
| HT-16 | Y | Y | Y | Companies Registry XLS |
| HT-17 | Y | Y | Y | Marine notices CSV |
| HT-18 | N | N | Y | **404** on recorded Insurance Authority CSV URL |
| HT-19 | Y | Y | Y | HA A&E attendance JSON |
| HT-20 | N | N | Y | **422** on batch stop-route without a working parameter set this pass |
| ST-01 | Y | Y | Y | Land Registry XLS |
| ST-02 | Y | Y | Y | C&SD JSON with `full_series=1` |
| ST-03 | Y | Y | Y | Same URL as HT-15 (separate sample row) |
| ST-04 | Y | Y | Y | Same URL as HT-19 |
| ST-05 | Y | Y | Y | WFSFAA XLSX |
| ST-06 | Y | Y | Y | C&SD JSON |
| ST-07 | N | N | Y | `download_excel=1` returned **HTML**, not a spreadsheet |
| ST-08 | Y | Y | Y | C&SD JSON |
| ST-09 | Y | Y | Y | Same URL as HT-11 |
| ST-10 | N | N | Y | CSDI geoportal HTML only |
| ST-11 | Y | Y | Y | C&SD JSON |
| ST-12 | Y | Y | Y | C&SD JSON |
| ST-13 | Y | Y | Y | C&SD JSON |
| ST-14 | N | N | Y | CSDI geoportal HTML only |
| ST-15 | Y | Y | Y | Town Planning Board XLSX |
| DL-01 | Y | Y | Y | Population by District Council; fields DC, DCDesc, period, figure |
| DL-02 | Y | Y | Y | Same URL as HT-01 |
| DL-03 | Y | Y | Y | RVD private domestic stock by district CSV |
| DL-04 | Y | Y | Y | EAC 2019 DCCA JSON boundary |
| DL-05 | Y | Y | N | CSW GetCapabilities XML OK; **no CSDI terms page found** (404 on tried paths) |

## Failures worth remembering

1. Catalogue metadata can point at a **portal page** (CSDI) instead of a downloadable file. Discovery ≠ content.
2. Some “API” or batch URLs need parameters that are not obvious from the URL alone (HT-07, HT-20).
3. Some download links return HTML wrappers (ST-07).
4. Listed CSV URLs can 404 (HT-18).
5. Portal terms cover DATA.GOV.HK “Data” with attribution. They do not automatically prove every spatial service behind a geoportal link has the same conditions.

## What this does not prove

- That builders need KnowTheShape  
- That DistrictLens joins are ready (geo compatibility still separate)  
- That commercial reuse is safe for every publisher beyond the portal Terms of Use text  
- Experiment 1 progress (still 0/10)  
