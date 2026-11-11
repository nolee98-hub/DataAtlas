# Coverage sample design — 40 resources

**Filed:** 2026-11-11  
**Track:** D-023 Track 01  
**Rule:** No coverage rate may be published until this list is fixed. This file fixes it.

## Design

| Parameter | Value |
|---|---|
| Unit | **Resource URL**, not CKAN package |
| Size | **40** |
| Mix | 20 high-traffic · 15 stratified CKAN groups · 5 DistrictLens |
| Discovery source allowed | DATA.GOV.HK, CSDI, or the publisher’s own list |
| Discovery source forbidden | HK Data Atlas and any other third-party directory |
| Method | Read-only GET. Do not mirror files |

High-traffic rows come from the 2025 usage-statistics leaders already summed in [hk-gba-market-evidence.md](../desk-research/hk-gba-market-evidence.md). Stratified rows take the first package returned by `package_search?fq=groups:<group>&rows=1` on 2026-11-11 for fifteen CKAN groups, then the first listed resource (or the machine-readable resource noted below). DistrictLens rows are chosen for the cross-domain demo, not for traffic.

## Scoring sheet

For each resource ID, record yes/no on four indicators. A hit requires the definition in [next-stage-research-framework.md](../next-stage-research-framework.md).

| Column | Hit means |
|---|---|
| Official discovery | Found via DATA.GOV.HK, CSDI, or the publisher list. Package id and official page recorded |
| URL content read | Original URL returned a non-empty body of the stated type |
| Structure understood | Fields needed to interpret the sample were identified from the payload or official docs |
| Terms understood | An official terms or licence page was read, and reuse classed as **allowed**, **restricted**, or **still ambiguous after reading**. “Not yet opened” is a miss |

Status ladder (optional detail, not a fifth rate): DISCOVERED → DOCUMENTED → ACCESS_TESTED → SAMPLE_RETRIEVED → STRUCTURE_VERIFIED → LICENCE_REVIEWED. Do not mark INTEGRATION_CANDIDATE without structure and terms.

## Fixed sample — high-traffic (HT-01 … HT-20)

| ID | Publisher | Catalogue / package | Resource under test | Stated format |
|---|---|---|---|---|
| HT-01 | Transport Department | `hk-td-sm_4-traffic-data-strategic-major-roads` | https://static.data.gov.hk/td/traffic-data-strategic-major-roads/info/traffic_speed_volume_occ_info.csv | CSV |
| HT-02 | Transport Department | same | https://resource.data.one.gov.hk/td/traffic-detectors/irnAvgSpeed-all.xml | XML |
| HT-03 | Transport Department | `hk-td-tis_10-monthly-traffic-and-transport-digest` | https://www.td.gov.hk/datagovhk_td/mttd/resources/keystat.xls | XLS |
| HT-04 | Citybus Limited | `ctb-eta-transport-realtime-eta` | https://rt.data.gov.hk/v1/transport/citybus-nwfb/company/ctb | JSON |
| HT-05 | Citybus Limited | same | https://rt.data.gov.hk/v1/transport/citybus-nwfb/route/ctb | JSON |
| HT-06 | New Lantao Bus | `nlb-bus-nlb-bus-service-v2` | https://rt.data.gov.hk/v2/transport/nlb/route.php?action=list | JSON |
| HT-07 | MTR Corporation | `mtr-data2-nexttrain-data` | https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php | JSON |
| HT-08 | MTR Corporation | `mtr-data-routes-fares-barrier-free-facilities` | https://opendata.mtr.com.hk/data/mtr_lines_and_stations.csv | CSV |
| HT-09 | Hong Kong Observatory | `hk-hko-rss-current-weather-report` | https://rss.weather.gov.hk/rss/CurrentWeather.xml | RSS |
| HT-10 | Hong Kong Observatory | `hk-hko-rss-local-weather-forecast` | https://rss.weather.gov.hk/rss/LocalWeatherForecast.xml | RSS |
| HT-11 | Hong Kong Observatory | `hk-hko-rss-tropical-cyclone-best-track-data` | https://data.weather.gov.hk/weatherAPI/hko_data/tc/HKO2024BST.csv | CSV |
| HT-12 | Lands Department | `hk-landsd-lao-land-sale-records` | https://www.landsd.gov.hk/landsd_psi_data/LAO/land_sale_records_2012_2013.xlsx | XLSX |
| HT-13 | Lands Department | `hk-landsd-openmap-landsd-government-land-licence` | https://portal.csdi.gov.hk/geoportal/?datasetId=landsd_rcd_1637715982550_8022 | CSDI page |
| HT-14 | Environmental Protection Department | `hk-epd-airteam-current-aqhi-of-individual-air-quality-monitoring-stations` | https://www.aqhi.gov.hk/epd/ddata/html/out/aqhi_ind_rss_Eng.xml | RSS |
| HT-15 | Environmental Protection Department | `hk-epd-marineteam-marine-water-quality-recent-data` | https://cd.epic.epd.gov.hk/marinepsi/en/marinerecent/marine-recent-en.csv | CSV |
| HT-16 | Companies Registry | `hk-cr-crdata-stat-ml-fsd` | https://www.cr.gov.hk/datagovhk/psi/ML_statistics_01.xls | XLS |
| HT-17 | Marine Department | `hk-md-mardep-marine-department-notices` | https://www.mardep.gov.hk/filemanager/notice/en/marine_department_notice_en.csv | CSV |
| HT-18 | Insurance Authority | `ia-ia1-partinsurers` | https://www.ia.org.hk/en/infocenter/statistics/files/poi.csv | CSV |
| HT-19 | Hospital Authority | `hospital-hadata-service-ambulatory-community` | https://www.ha.org.hk/opendata/ae-attnd-en.json | JSON |
| HT-20 | Digital Policy Office | `hk-dpo-datagovhk1-transport-bus-route-list-and-eta-spcific-bus-stop` | https://rt.data.gov.hk/v1.1/transport/batch/stop-route | JSON |

## Fixed sample — stratified CKAN groups (ST-01 … ST-15)

First package from `fq=groups:<group>` on 2026-11-11, resource as listed.

| ID | Group | Package | Resource under test | Stated format |
|---|---|---|---|---|
| ST-01 | housing | `hk-lr-data4-landreg` | https://www.landreg.gov.hk/datagovhk/202101_data.xls | XLS |
| ST-02 | population | `hk-censtatd-tablechart-115-01011` | https://www.censtatd.gov.hk/api/get.php?id=115-01011&lang=en&full_series=1 | JSON |
| ST-03 | environment | `hk-epd-marineteam-marine-water-quality-recent-data` | https://cd.epic.epd.gov.hk/marinepsi/en/marinerecent/marine-recent-en.csv | CSV |
| ST-04 | health | `hospital-hadata-service-ambulatory-community` | https://www.ha.org.hk/opendata/ae-attnd-en.json | JSON |
| ST-05 | education | `hk-wfsfaa-sfo_01-faeaec-stats` | https://www.wfsfaa.gov.hk/sfo/psi/faeaec/FAEAEC_Statistics_en.xlsx | XLSX |
| ST-06 | finance | `hk-censtatd-tablechart-340-47012` | https://www.censtatd.gov.hk/api/get.php?id=340-47012&lang=en&full_series=1 | JSON |
| ST-07 | commerce-and-industry | `hk-censtatd-tablechart-b1080015` | https://www.censtatd.gov.hk/en/wbr.html?ecode=B10800152026MM10&download_excel=1 | XLSX link |
| ST-08 | food | `hk-censtatd-tablechart-990-92071` | https://www.censtatd.gov.hk/api/get.php?id=990-92071&lang=en&full_series=1 | JSON |
| ST-09 | climate-and-weather | `hk-hko-rss-tropical-cyclone-best-track-data` | https://data.weather.gov.hk/weatherAPI/hko_data/tc/HKO2024BST.csv | CSV |
| ST-10 | city-management | `hk-hyd-xpmsteam-xpms-data` | https://portal.csdi.gov.hk/geoportal/?datasetId=hyd_rcd_1629267205230_65124 | CSDI page |
| ST-11 | law-and-security | `hk-censtatd-tablechart-940-92032` | https://www.censtatd.gov.hk/api/get.php?id=940-92032&lang=en&full_series=1 | JSON |
| ST-12 | employment-and-labour | `hk-censtatd-tablechart-225-27001` | https://www.censtatd.gov.hk/api/get.php?id=225-27001&lang=en&full_series=1 | JSON |
| ST-13 | recreation-and-culture | `hk-censtatd-tablechart-945-89001` | https://www.censtatd.gov.hk/api/get.php?id=945-89001&lang=en&full_series=1 | JSON |
| ST-14 | social-welfare | `hk-swd-rm-list-of-bps-rchds` | https://portal.csdi.gov.hk/geoportal/?datasetId=swd_rcd_1665472157743_21779 | CSDI page |
| ST-15 | development | `tpd-tpb1-town-planning-board-annual-statistics-report` | https://www.tpb.gov.hk/en/resources/open_data/2024_TPB_Annual_Statistics_Report.xlsx | XLSX |

Note: ST-03, ST-04, and ST-09 share the same URL as HT-15, HT-19, and HT-11. They remain separate sample rows because the draw rule is different. Rates use n=40 rows, not 40 unique URLs.

## Fixed sample — DistrictLens (DL-01 … DL-05)

| ID | Role | Package / source | Resource under test | Stated format |
|---|---|---|---|---|
| DL-01 | Population by district | `hk-censtatd-tablechart-170-05015` | https://www.censtatd.gov.hk/api/get.php?id=170-05015&lang=en&full_series=1 | JSON |
| DL-02 | Transport detectors | `hk-td-sm_4-traffic-data-strategic-major-roads` | https://static.data.gov.hk/td/traffic-data-strategic-major-roads/info/traffic_speed_volume_occ_info.csv | CSV |
| DL-03 | Property stock by district | `hk-rvd-tsinfo_rvd-property-market-statistics` | https://www.rvd.gov.hk/datagovhk/Private_Dom_Stock_by_District_Eng.csv | CSV |
| DL-04 | District constituency boundary | `eac-eacpsi01-dcca-boundaries-2019` | https://www.eac.hk/datagovhk/dc2019/DCCA2019.json | JSON |
| DL-05 | CSDI catalogue probe | CSDI CSW (documented) | https://portal.csdi.gov.hk/geoportal/csw?service=CSW&version=2.0.2&request=GetCapabilities | XML |

## Terms pages to open (shared targets)

Where a resource has no per-file licence field, open one of these publisher or portal pages and classify after reading:

- https://data.gov.hk/en/terms-and-conditions  
- https://www.censtatd.gov.hk/en/page_1167.html (or the API help page returned in a C&SD JSON header)  
- Publisher about / PSI / copyright pages linked from the dataset page when present  

Empty CKAN `license_id` is not a terms hit.

## Out of scope for this sample

- Harvesting every resource under a package  
- Writing parsers into the product  
- Claiming commercial reuse without a terms hit  
