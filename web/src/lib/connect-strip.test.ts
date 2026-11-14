import { describe, expect, it } from "vitest";
import { buildConnectStrip } from "@/lib/connect-strip";
import type { SourceRecord } from "@/lib/types";

const EXAMPLE =
  "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&sta=HOK";

function source(overrides: Partial<SourceRecord> = {}): SourceRecord {
  return {
    id: "TEST-1",
    name: "Test source",
    provider: "Test publisher",
    country: "Hong Kong",
    region: "East Asia",
    category: "Mobility",
    access: "Open",
    price: "",
    auth: "",
    coverage: "",
    freshness: "",
    format: "",
    description: "",
    docsUrl: "",
    endpointSample: "",
    icon: "·",
    tags: [],
    recordKind: "curated",
    use: "",
    howToStart: "",
    accessClarity: "",
    docsClarity: "",
    evalHttpNote: "",
    evalAppSuccess: "",
    evalFormatCheck: "",
    evalRequiredParams: "",
    evalFreshnessEvidence: "",
    evalLastChecked: "",
    knownFailure: "",
    connectionGuide: "",
    ...overrides,
  };
}

describe("buildConnectStrip", () => {
  it("builds a first request from a schedule URL and recorded fields", () => {
    const model = buildConnectStrip(
      source({
        endpointSample: EXAMPLE,
        auth: "No key",
        format: "REST · JSON",
        evalRequiredParams: "line, sta required",
        accessClarity: "Open GET; BYOK to publisher",
        coverage: "UNKNOWN",
        freshness: "Realtime",
        evalFreshnessEvidence: "Publisher describes the feed as real-time.",
      }),
    );

    expect(model.method).toBe("GET");
    expect(model.exampleUrl).toBe(EXAMPLE);
    expect(model.baseUrl).toBe(
      "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php",
    );
    expect(model.queryParams).toEqual([
      { name: "line", value: "AEL", required: true },
      { name: "sta", value: "HOK", required: true },
    ]);
    expect(model.auth).toBe("No key");
    expect(model.format).toBe("REST · JSON");
    expect(model.coverage).toBe("UNKNOWN");
    expect(model.freshnessLabel).toBe("Realtime");
    expect(model.freshnessEvidence).toBe(
      "Publisher describes the feed as real-time.",
    );
  });

  it("does not label an unnamed query param required", () => {
    const model = buildConnectStrip(
      source({
        endpointSample:
          "https://example.com/schedule?line=AEL&sta=HOK&lang=EN",
        evalRequiredParams: "line, sta required",
      }),
    );

    expect(model.queryParams.find((param) => param.name === "lang")).toEqual({
      name: "lang",
      value: "EN",
      required: null,
    });
    expect(model.queryParams.find((param) => param.name === "line")?.required).toBe(
      true,
    );
  });

  it("does not label a param required when the note says optional", () => {
    const model = buildConnectStrip(
      source({
        endpointSample: "https://example.com/schedule?line=AEL&lang=EN",
        evalRequiredParams: "line required, lang optional",
      }),
    );

    expect(model.queryParams.find((param) => param.name === "line")?.required).toBe(
      true,
    );
    expect(model.queryParams.find((param) => param.name === "lang")?.required).toBe(
      null,
    );
  });

  it("leaves required null when the note names params but never says required", () => {
    const model = buildConnectStrip(
      source({
        endpointSample:
          "https://example.com/get.php?id=115&lang=en&full_series=1",
        evalRequiredParams: "id, lang; full_series used",
      }),
    );

    expect(model.queryParams.every((param) => param.required === null)).toBe(
      true,
    );
  });

  it("does not treat a longer word as the param name", () => {
    const model = buildConnectStrip(
      source({
        endpointSample: "https://example.com/a?sta=HOK",
        evalRequiredParams: "station required",
      }),
    );

    expect(model.queryParams[0]?.required).toBe(null);
  });

  it("returns no request URL for an empty or non-http endpoint", () => {
    for (const endpointSample of [
      "",
      "   ",
      "ftp://files.example/data",
      "notes/readme.txt",
      "See https://docs.example/guide",
    ]) {
      const model = buildConnectStrip(
        source({
          endpointSample,
          accessClarity: "Open GET; BYOK to publisher",
        }),
      );
      expect(model.exampleUrl).toBeNull();
      expect(model.baseUrl).toBeNull();
      expect(model.queryParams).toEqual([]);
    }
  });

  it("keeps a prose method when the endpoint is not http", () => {
    const model = buildConnectStrip(
      source({
        endpointSample: "ftp://files.example/data",
        accessClarity: "Open GET; BYOK to publisher",
      }),
    );

    expect(model.method).toBe("GET");
    expect(model.exampleUrl).toBeNull();
  });

  it("prefers a method prefix on the endpoint over later prose", () => {
    const model = buildConnectStrip(
      source({
        endpointSample: "POST https://example.com/hook",
        accessClarity: "Open GET; BYOK to publisher",
      }),
    );

    expect(model.method).toBe("POST");
    expect(model.exampleUrl).toBe("https://example.com/hook");
    expect(model.baseUrl).toBe("https://example.com/hook");
    expect(model.queryParams).toEqual([]);
  });

  it("returns a null method when no clear HTTP token exists", () => {
    const model = buildConnectStrip(
      source({
        endpointSample: "https://example.com/data",
        accessClarity: "Key required.",
        howToStart: "Call the publisher URL with your own client.",
        connectionGuide: "Use your own credentials. Getting started is local.",
      }),
    );

    expect(model.method).toBeNull();
  });

  it("uses the first prose method and ignores a later one", () => {
    const model = buildConnectStrip(
      source({
        endpointSample: "https://example.com/data",
        accessClarity: "Open GET; BYOK to publisher",
        howToStart: "POST a body if you need updates.",
      }),
    );

    expect(model.method).toBe("GET");
  });

  it("stores blank freshness as null and keeps stored coverage text", () => {
    const model = buildConnectStrip(
      source({
        coverage: "UNKNOWN",
        freshness: "  ",
        evalFreshnessEvidence: "  ",
        auth: "No key",
        format: "REST · JSON",
      }),
    );

    expect(model.coverage).toBe("UNKNOWN");
    expect(model.freshnessLabel).toBeNull();
    expect(model.freshnessEvidence).toBeNull();
    expect(model.auth).toBe("No key");
    expect(model.format).toBe("REST · JSON");
  });
});
