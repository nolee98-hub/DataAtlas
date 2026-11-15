import { describe, expect, it } from "vitest";
import { getMessages } from "@/i18n/messages";
import type { CatalogSourceView } from "@/lib/types";
import {
  DISCOVER_FIELDS,
  SHORTLIST_CAP,
  buildDiscoverPageModel,
  readDiscoverQuery,
} from "@/components/discover/discover-page-model";

const messages = getMessages("en");

function source(
  id: string,
  overrides: Partial<CatalogSourceView> = {},
): CatalogSourceView {
  return {
    id,
    name: `Name ${id}`,
    provider: `Provider ${id}`,
    country: "Hong Kong",
    region: "East Asia",
    category: "Mobility",
    access: "Key",
    price: "Free",
    auth: "API key",
    coverage: "Selected routes",
    freshness: "Near real-time",
    format: "JSON",
    description: "A listing.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/example",
    icon: "↗",
    tags: ["Hong Kong", "Transport", "Arrivals"],
    recordKind: "sample",
    use: `Use ${id}`,
    howToStart: "Call the publisher yourself.",
    accessClarity: "API key required.",
    docsClarity: "Docs summarised.",
    evalHttpNote: "",
    evalAppSuccess: "Fail · missing route",
    evalFormatCheck: "JSON",
    evalRequiredParams: "route required",
    evalFreshnessEvidence: "",
    evalLastChecked: "2026-11-12",
    knownFailure: "",
    connectionGuide: "Use your own client.",
    trustStatus: "UNPUBLISHED",
    ...overrides,
  };
}

function model(
  results: CatalogSourceView[],
  total = results.length,
  query = readDiscoverQuery({}),
) {
  return buildDiscoverPageModel({
    locale: "en",
    messages,
    query,
    catalogOrigin: "sample-fallback",
    results,
    total,
    homeHref: "/en",
  });
}

describe("readDiscoverQuery", () => {
  it("reads GET names q, region, category, and access", () => {
    const query = readDiscoverQuery({
      [DISCOVER_FIELDS.q]: ["Hong Kong transport arrivals", "ignored"],
      [DISCOVER_FIELDS.region]: ["East Asia", "South Asia"],
      [DISCOVER_FIELDS.category]: "Mobility",
      [DISCOVER_FIELDS.access]: ["Key", "Bogus", "Open"],
    });

    expect(DISCOVER_FIELDS).toEqual({
      q: "q",
      region: "region",
      category: "category",
      access: "access",
    });
    expect(query.q).toBe("Hong Kong transport arrivals");
    expect(query.regions).toEqual(["East Asia", "South Asia"]);
    expect(query.categories).toEqual(["Mobility"]);
    expect(query.access).toEqual(["Key", "Open"]);
  });

  it("treats missing params as an empty query", () => {
    expect(readDiscoverQuery({})).toEqual({
      q: "",
      regions: [],
      categories: [],
      access: [],
    });
  });
});

describe("buildDiscoverPageModel", () => {
  it("locks the shortlist at five and uses the capped copy when total is higher", () => {
    expect(SHORTLIST_CAP).toBe(5);
    const page = model(
      ["a", "b", "c", "d", "e", "f"].map((id) => source(id)),
      12,
    );

    expect(page.stage.kind).toBe("shortlist");
    if (page.stage.kind !== "shortlist") return;
    expect(page.stage.rows.map((row) => row.id)).toEqual([
      "a",
      "b",
      "c",
      "d",
      "e",
    ]);
    expect(page.stage.countLabel).toBe("5 of 12 sources");
    expect(page.stage.capNote).toBe(messages.discover.resultsCap);
    expect(page.stage.scope).toBe(messages.discover.resultsMatching);
  });

  it("uses the open count when the total is inside the cap", () => {
    const page = model([source("only")]);
    expect(page.stage.kind).toBe("shortlist");
    if (page.stage.kind !== "shortlist") return;
    expect(page.stage.countLabel).toBe("1 source");
    expect(page.stage.capNote).toBeNull();
    expect(page.stage.rows).toHaveLength(1);
  });

  it("shares Required, Format, and Checked headers and keeps slot 0 on the row", () => {
    const page = model([
      source("sample-row"),
      source("curated-row", {
        recordKind: "curated",
        trustStatus: "VERIFIED",
        published: true,
        evaluationOverall: "PASS",
        evaluationRequired: "line, sta",
        evaluationFormat: "JSON",
        evaluationCheckedAt: "2026-11-12T00:00:00.000Z",
      }),
    ]);

    expect(page.stage.kind).toBe("shortlist");
    if (page.stage.kind !== "shortlist") return;
    expect(page.stage.columnHeaders.map((header) => header.id)).toEqual([
      "required",
      "format",
      "checked",
    ]);
    expect(page.stage.columnHeaders.map((header) => header.label)).toEqual([
      messages.discover.evalRequired,
      messages.discover.evalFormat,
      messages.discover.evalChecked,
    ]);
    expect(
      page.stage.columnHeaders.some(
        (header) =>
          header.label === messages.discover.evalAppSuccess ||
          header.label === messages.discover.evalOverall,
      ),
    ).toBe(false);

    const [sampleRow, curatedRow] = page.stage.rows;
    expect(sampleRow?.cells.map((cell) => cell.id)).toEqual([
      "app",
      "required",
      "format",
      "checked",
    ]);
    expect(sampleRow?.cells[0]).toMatchObject({
      id: "app",
      label: messages.discover.evalAppSuccess,
      value: "Fail · missing route",
      tone: "warn",
    });
    expect(curatedRow?.cells[0]).toMatchObject({
      id: "app",
      label: messages.discover.evalOverall,
      value: "PASS",
      tone: "ok",
    });
    expect(sampleRow?.cells[3]?.tone).toBe("neutral");
    expect(sampleRow?.truthLabel).toBe(messages.status.sample);
    expect(curatedRow?.truthLabel).toBe(messages.status.verified);
    expect(sampleRow?.extras.map((extra) => extra.id)).toContain("howToStart");
    expect(sampleRow?.cells).toHaveLength(4);
  });

  it("keeps one truth label and does not call a suspended curated source verified copy", () => {
    const page = model([
      source("suspended", {
        recordKind: "curated",
        trustStatus: "VERIFIED",
        published: true,
        verificationSuspendedAt: "2026-11-01T00:00:00.000Z",
        evaluationOverall: "PASS",
      }),
    ]);

    expect(page.stage.kind).toBe("shortlist");
    if (page.stage.kind !== "shortlist") return;
    expect(page.stage.rows[0]?.truthLabel).toBe(messages.status.suspended);
    expect(page.stage.blurb).toBe(messages.discover.sectionBlurbSample);
    expect(page.stage.caveat).toBe(messages.discover.heroCaveatSample);
    expect(JSON.stringify(page.stage.rows[0])).toContain(
      messages.status.suspended,
    );
    const truthKeys = Object.keys(page.stage.rows[0] ?? {}).filter((key) =>
      key.toLowerCase().includes("truth"),
    );
    expect(truthKeys).toEqual(["truthLabel"]);
  });

  it("switches the stage to empty instead of an empty row list", () => {
    const page = model([], 0, readDiscoverQuery({ q: "nowhere" }));
    expect(page.stage.kind).toBe("empty");
    if (page.stage.kind !== "empty") return;
    expect(page.stage.emptyTitle).toBe(messages.discover.emptyTitle);
    expect(page.stage.emptyBody).toBe(messages.discover.emptyBody);
    expect(page.stage.countLabel).toBe("0 sources");
    expect(page.stage.scope).toBe("for “nowhere”");
    expect("rows" in page.stage).toBe(false);
    expect("columnHeaders" in page.stage).toBe(false);
  });

  it("puts the plain-language need on the instrument and the catalog origin on the model", () => {
    const page = model([source("a")], 1, readDiscoverQuery({ q: "Singapore" }));
    expect(page.instrument.needLine).toBe(messages.discover.heroBody);
    expect(page.instrument.search.qName).toBe(DISCOVER_FIELDS.q);
    expect(page.instrument.search.q).toBe("Singapore");
    expect(page.instrument.search.suggestions.map((item) => item.label)).toEqual(
      [
        "Hong Kong open district data",
        "Hong Kong transport arrivals",
        "Population data for Japan",
        "Singapore",
      ],
    );
    expect(page.instrument.search.suggestions[1]?.href).toBe(
      "/en?q=Hong%20Kong%20transport%20arrivals",
    );
    expect(page.instrument.filters.groups.map((group) => group.name)).toEqual([
      DISCOVER_FIELDS.region,
      DISCOVER_FIELDS.category,
      DISCOVER_FIELDS.access,
    ]);
    expect(page.origin.modeLabel).toBe(messages.discover.catalogOriginSample);
    expect(page.origin.note).toBe(messages.discover.catalogOriginSampleNote);
    expect(page.stage.kind).toBe("shortlist");
    if (page.stage.kind !== "shortlist") return;
    expect(page.stage.title).toBe(messages.discover.shortlistTitle);
    expect(page.stage.rows[0]?.href).toBe("/en/sources/a");
  });
});
