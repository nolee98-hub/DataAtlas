import type { SourceRecord } from "@/lib/types";

/**
 * Illustrative catalog seeds ported from prototype/index.html.
 * All records are recordKind: "sample". Not live or verified publishers.
 */
export const SAMPLE_SOURCES: SourceRecord[] = [
  {
    id: "HK-PUB-001",
    name: "District Statistics Snapshot",
    provider: "Sample Hong Kong public-data listing",
    country: "Hong Kong",
    region: "East Asia",
    category: "Public data",
    access: "Open",
    price: "Open access · sample",
    auth: "No key (illustrative)",
    coverage: "District-level indicators (illustrative)",
    freshness: "Periodic releases (illustrative)",
    format: "CSV · JSON (illustrative)",
    description:
      "An illustrative Hong Kong public-statistics listing for district indicators. Not a DATA.GOV.HK package and not a verified download.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/hk/district-stats",
    icon: "◫",
    tags: ["Hong Kong", "District", "Open data", "Statistics"],
    recordKind: "sample",
    use: "Show district-level public indicators in a Hong Kong side project.",
    howToStart:
      "Open the sample open-data page and download or call with no key. Confirm the real licence on the official portal yourself.",
    accessClarity: "Illustrative: open access, no key.",
    docsClarity:
      "Illustrative: field notes are assumed, not audited against a live portal.",
    evalHttpNote:
      "HTTP 200 possible while body is HTML (illustrative portal pattern).",
    evalAppSuccess:
      "Fail · declared CSV/Excel can return HTML login or portal page (illustrative).",
    evalFormatCheck:
      "Mismatch risk · Content-Type / magic bytes vs declared format (illustrative).",
    evalRequiredParams:
      "Resource id or package path required; bare portal URL is not enough (illustrative).",
    evalFreshnessEvidence:
      "Release date on portal page only — not measured in this preview.",
    evalLastChecked: "Sample label · 2026-11-12 (not a live re-probe).",
    knownFailure:
      "Treating a portal download link as a stable machine API without format checks.",
    connectionGuide:
      "1) Open the official portal yourself. 2) Confirm licence. 3) Download or call with your own client. KnowTheShape does not hold keys or proxy.",
  },
  {
    id: "HK-MOB-002",
    name: "Arrival and Departure Board Feed",
    provider: "Sample Hong Kong mobility listing",
    country: "Hong Kong",
    region: "East Asia",
    category: "Mobility",
    access: "Key",
    price: "Free registration · sample",
    auth: "API key (illustrative)",
    coverage: "Selected routes and stops (illustrative)",
    freshness: "Near real-time (illustrative)",
    format: "REST · JSON",
    description:
      "An illustrative Hong Kong transport-arrival listing used to compare access and freshness before connecting. Not a live operator feed.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/hk/arrivals",
    icon: "↗",
    tags: ["Hong Kong", "Transport", "Arrivals", "Live feed"],
    recordKind: "sample",
    use: "Show next-arrival times for selected Hong Kong routes.",
    howToStart:
      "Register for a sample key with the fictional provider, then call the sample endpoint. This preview does not register you or call a real operator.",
    accessClarity: "Illustrative: free registration and an API key.",
    docsClarity:
      "Illustrative: auth steps are summarised, not checked against a live document.",
    evalHttpNote:
      "HTTP 200 can wrap an application-level fail JSON (illustrative).",
    evalAppSuccess:
      "Fail without required route/stop params — body may still be HTTP 200 (illustrative).",
    evalFormatCheck: "Pass when params valid · JSON (illustrative).",
    evalRequiredParams:
      "route / stop (or equivalent) required; omit → app fail (illustrative).",
    evalFreshnessEvidence:
      "Near-real-time claim is a label; timestamp field not inspected here.",
    evalLastChecked: "Sample label · 2026-11-12 (not a live re-probe).",
    knownFailure: "Assuming HTTP 200 means usable arrival data.",
    connectionGuide:
      "1) Register for your own key with the publisher. 2) Call the documented endpoint from your machine. 3) Check application status fields, not only HTTP. No key is sent to KnowTheShape.",
  },
  {
    id: "SG-MOB-001",
    name: "Metro & Bus Service Feed",
    provider: "Sample civic data provider",
    country: "Singapore",
    region: "Southeast Asia",
    category: "Mobility",
    access: "Key",
    price: "Free tier · sample",
    auth: "API key (illustrative)",
    coverage: "City-wide transit routes and service updates",
    freshness: "Near real-time (illustrative)",
    format: "REST · JSON",
    description:
      "A sample mobility listing for route, stop and service-status data. Designed to demonstrate how coverage and access requirements appear before integration.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/sg/transit",
    icon: "↗",
    tags: ["Transport", "GTFS-like", "Live feed"],
    recordKind: "sample",
    use: "Show bus and metro status in a Singapore app.",
    howToStart:
      "Read the sample docs, then create your own key with the provider. This preview does not apply for you.",
    accessClarity: "Illustrative: API key, no approval step shown.",
    docsClarity:
      "Illustrative: auth steps are summarised, not checked against a live document.",
    evalHttpNote: "HTTP 200 with a default page of results (illustrative).",
    evalAppSuccess:
      "Partial · default page ≪ total records without paging params (illustrative).",
    evalFormatCheck: "Pass · JSON page (illustrative).",
    evalRequiredParams:
      "API key + paging / limit params to leave the default window (illustrative).",
    evalFreshnessEvidence:
      "Service-update timestamp not checked in this preview.",
    evalLastChecked: "Sample label · 2026-11-12 (not a live re-probe).",
    knownFailure:
      "Integrating on the first page and assuming city-wide coverage.",
    connectionGuide:
      "1) Create your own key. 2) Page through results with documented params. 3) Confirm total vs returned count before shipping.",
  },
  {
    id: "JP-PUB-014",
    name: "Regional Population Statistics",
    provider: "Sample national statistics source",
    country: "Japan",
    region: "East Asia",
    category: "Public data",
    access: "Open",
    price: "Open access · sample",
    auth: "Free appId registration (illustrative)",
    coverage: "Prefecture and municipality level",
    freshness: "Monthly / quarterly (illustrative)",
    format: "REST · CSV · JSON",
    description:
      "A sample public-statistics listing for population, household and demographic indicators, with geographic coverage notes. Open label still implies an application id pattern.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/jp/population",
    icon: "◫",
    tags: ["Demographics", "Statistics", "Open data"],
    recordKind: "sample",
    use: "Look up population figures by prefecture.",
    howToStart:
      "Register for a free application id with the sample publisher, then pass it on each call. “Open access” here still needs your own appId — this preview does not register you.",
    accessClarity:
      "Illustrative: free registration · appId required despite Open label.",
    docsClarity: "Illustrative: a short readme is assumed, not audited.",
    evalHttpNote:
      "HTTP 200 with STATUS / error code in body when appId missing (illustrative e-Stat-style pattern).",
    evalAppSuccess: "Fail without appId / application id (illustrative).",
    evalFormatCheck: "Pass when authenticated · CSV/JSON (illustrative).",
    evalRequiredParams:
      "appId (or equivalent) required; “open” still needs registration (illustrative).",
    evalFreshnessEvidence:
      "Monthly/quarterly release note on docs — not measured here.",
    evalLastChecked: "Sample label · 2026-11-12 (not a live re-probe).",
    knownFailure:
      "Calling without an application id because the listing said Open.",
    connectionGuide:
      "1) Register for your own appId with the publisher. 2) Pass it on every call from your environment. 3) Confirm licence. KnowTheShape never stores the id.",
  },
  {
    id: "ID-COM-023",
    name: "Marketplace Product Signals",
    provider: "Sample commerce data provider",
    country: "Indonesia",
    region: "Southeast Asia",
    category: "Commerce",
    access: "Commercial",
    price: "Usage-based · sample",
    auth: "Partner credential (illustrative)",
    coverage: "Selected marketplace categories",
    freshness: "Daily (illustrative)",
    format: "REST · JSON",
    description:
      "A sample commerce-data listing illustrating product catalogue, pricing and category signals. Commercial reuse and provider permissions would need review.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/id/commerce",
    icon: "◈",
    tags: ["E-commerce", "Products", "Pricing"],
    recordKind: "sample",
    use: "Compare product signals in selected Indonesian marketplace categories.",
    howToStart:
      "Ask the sample provider for a partner credential. Commercial use is not cleared here.",
    accessClarity: "Illustrative: partner credential and a commercial plan.",
    docsClarity: "Illustrative: docs are marked incomplete.",
    evalHttpNote:
      "Unknown · commercial credential not exercised in this preview.",
    evalAppSuccess: "Unknown · no sample call without a partner key.",
    evalFormatCheck: "Unknown · schema not inspected.",
    evalRequiredParams:
      "Partner credential + category filters (illustrative).",
    evalFreshnessEvidence: "Daily claim is a marketing label only.",
    evalLastChecked: "Sample label · 2026-11-12 (illustrative fixture, not a live re-probe).",
    knownFailure: "Assuming commercial docs imply a tested first call.",
    connectionGuide:
      "1) Request a partner credential from the publisher. 2) Confirm commercial reuse terms. 3) Run a local smoke call yourself.",
  },
  {
    id: "TH-CLI-006",
    name: "Regional Weather Observations",
    provider: "Sample climate data provider",
    country: "Thailand",
    region: "Southeast Asia",
    category: "Climate",
    access: "Open",
    price: "Free access · sample",
    auth: "No key (illustrative)",
    coverage: "Province and district level",
    freshness: "Hourly (illustrative)",
    format: "REST · JSON",
    description:
      "A sample weather listing for current conditions and historical observations. The card demonstrates freshness metadata and access transparency.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/th/weather",
    icon: "☼",
    tags: ["Weather", "Climate", "Time series"],
    recordKind: "sample",
    use: "Read weather observations for a Thai province.",
    howToStart:
      "Use the sample open endpoint for a trial read. Do not treat the sample host as a real weather service.",
    accessClarity: "Illustrative: open access, no key.",
    docsClarity:
      "Illustrative: hourly freshness is a label, not a measured check.",
    evalHttpNote: "HTTP 200 assumed for open observation JSON (illustrative).",
    evalAppSuccess: "Unknown · not probed in this preview.",
    evalFormatCheck: "Unknown · Content-Type not inspected here.",
    evalRequiredParams: "Province / station code (illustrative).",
    evalFreshnessEvidence:
      "“Hourly” is a sample label — no observation timestamp verified.",
    evalLastChecked: "Sample label · 2026-11-12 (illustrative fixture, not a live re-probe).",
    knownFailure:
      "Trusting freshness copy without reading observation time fields.",
    connectionGuide:
      "1) Call the publisher from your client. 2) Read observation timestamps. 3) Confirm redistribution terms.",
  },
  {
    id: "PH-PUB-011",
    name: "Local Government Boundaries",
    provider: "Sample public geospatial source",
    country: "Philippines",
    region: "Southeast Asia",
    category: "Public data",
    access: "Key",
    price: "Free registration · sample",
    auth: "API key (illustrative)",
    coverage: "Region, province, city and municipality",
    freshness: "Versioned releases (illustrative)",
    format: "REST · GeoJSON",
    description:
      "A sample geospatial dataset listing with administrative boundary coverage and a versioned release model.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/ph/boundaries",
    icon: "⌖",
    tags: ["Geospatial", "Administrative", "GeoJSON"],
    recordKind: "sample",
    use: "Load administrative boundaries for a Philippines map.",
    howToStart:
      "Register for the sample key, then request the GeoJSON. This page does not register you.",
    accessClarity: "Illustrative: free registration and an API key.",
    docsClarity:
      "Illustrative: versioned releases are described, not fetched.",
    evalHttpNote:
      "HTTP 200 for versioned GeoJSON when key present (illustrative).",
    evalAppSuccess: "Unknown · version pin not exercised here.",
    evalFormatCheck: "Pass expected · GeoJSON (illustrative).",
    evalRequiredParams: "API key + release version (illustrative).",
    evalFreshnessEvidence:
      "Versioned release tag on docs — not downloaded here.",
    evalLastChecked: "Sample label · 2026-11-12 (illustrative fixture, not a live re-probe).",
    knownFailure:
      "Pinning “latest” without recording the version used in production.",
    connectionGuide:
      "1) Register for your key. 2) Request a named release. 3) Store the version id in your repo.",
  },
  {
    id: "MY-BIZ-004",
    name: "Company Registry Lookup",
    provider: "Sample business information provider",
    country: "Malaysia",
    region: "Southeast Asia",
    category: "Business",
    access: "Commercial",
    price: "From $0.01 / lookup · sample",
    auth: "Partner credential (illustrative)",
    coverage: "Registered companies and entity status",
    freshness: "Daily (illustrative)",
    format: "REST · JSON",
    description:
      "A sample business-data listing showing how commercial access, per-call pricing and source verification could be compared.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/my/company",
    icon: "▦",
    tags: ["Company data", "Entity lookup", "B2B"],
    recordKind: "sample",
    use: "Look up a Malaysian company record.",
    howToStart:
      "Apply to the sample provider for a commercial key. Price shown is not a real quote.",
    accessClarity: "Illustrative: commercial access, per-lookup price.",
    docsClarity: "Illustrative: not marked verified.",
    evalHttpNote: "Unknown · commercial endpoint not called.",
    evalAppSuccess: "Unknown · partner key required.",
    evalFormatCheck: "Unknown.",
    evalRequiredParams: "Commercial key + company identifier (illustrative).",
    evalFreshnessEvidence: "“Daily” is a sample price-card claim only.",
    evalLastChecked: "Sample label · 2026-11-12 (illustrative fixture, not a live re-probe).",
    knownFailure:
      "Building on list price before a successful authenticated lookup.",
    connectionGuide:
      "1) Apply for a commercial key yourself. 2) Run one local lookup. 3) Confirm per-call terms. No billing through KnowTheShape.",
  },
];
