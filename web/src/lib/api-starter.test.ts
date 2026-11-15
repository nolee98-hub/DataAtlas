import { describe, expect, it } from "vitest";
import { buildApiStarter } from "@/lib/api-starter";
import type { ConnectStripModel } from "@/lib/connect-strip";

const MTR_URL =
  "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&sta=HOK";

function model(
  overrides: Partial<ConnectStripModel> = {},
): ConnectStripModel {
  return {
    method: "GET",
    exampleUrl: MTR_URL,
    baseUrl:
      "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php",
    queryParams: [
      { name: "line", value: "AEL", required: true },
      { name: "sta", value: "HOK", required: true },
    ],
    auth: "No key",
    format: "REST · JSON",
    coverage: "Hong Kong",
    freshnessEvidence: null,
    freshnessLabel: "Near real-time",
    ...overrides,
  };
}

describe("buildApiStarter", () => {
  it("builds MTR cURL from the existing endpoint and query parameters", () => {
    const starter = buildApiStarter(model());

    expect(starter.curl).toContain("curl");
    expect(starter.curl).toContain("-X GET");
    expect(starter.curl).toContain(MTR_URL);
    expect(starter.curl).toContain("line=AEL");
    expect(starter.curl).toContain("sta=HOK");
    expect(starter.incomplete).toBeNull();
  });

  it("builds MTR JavaScript Fetch with the same request", () => {
    const starter = buildApiStarter(model());

    expect(starter.fetch).toContain("fetch(");
    expect(starter.fetch).toContain(MTR_URL);
    expect(starter.fetch).toContain("method: \"GET\"");
    expect(starter.fetch).toContain("line=AEL");
    expect(starter.fetch).toContain("sta=HOK");
  });

  it("does not fabricate an authentication header or API key", () => {
    const withKeyNote = buildApiStarter(
      model({ auth: "API key required from the publisher" }),
    );
    const open = buildApiStarter(model({ auth: "No key" }));

    for (const starter of [withKeyNote, open]) {
      expect(starter.curl).not.toMatch(/Authorization/i);
      expect(starter.curl).not.toMatch(/api[_-]?key/i);
      expect(starter.curl).not.toMatch(/-H\s+'/i);
      expect(starter.fetch).not.toMatch(/headers\s*:/i);
      expect(starter.fetch).not.toMatch(/Authorization/i);
      expect(starter.fetch).not.toMatch(/api[_-]?key/i);
    }
    expect(withKeyNote.authReminder).toBe("API key required from the publisher");
  });

  it("does not invent a request when the endpoint is missing", () => {
    const starter = buildApiStarter(
      model({
        exampleUrl: null,
        baseUrl: null,
        queryParams: [],
      }),
    );

    expect(starter.curl).toBeNull();
    expect(starter.fetch).toBeNull();
    expect(starter.incomplete).toBe("missing-endpoint");
  });

  it("does not invent unknown query parameters", () => {
    const starter = buildApiStarter(
      model({
        exampleUrl:
          "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&sta=HOK",
        queryParams: [
          { name: "line", value: "AEL", required: true },
          { name: "sta", value: "HOK", required: true },
        ],
      }),
    );

    expect(starter.curl).not.toContain("app_id=");
    expect(starter.curl).not.toContain("apiKey=");
    expect(starter.fetch).not.toContain("app_id=");
  });

  it("keeps optional parameters out of required claims in the snippet", () => {
    const starter = buildApiStarter(
      model({
        queryParams: [
          { name: "line", value: "AEL", required: true },
          { name: "sta", value: "HOK", required: null },
          { name: "lang", value: "en", required: false },
        ],
        exampleUrl:
          "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&sta=HOK&lang=en",
      }),
    );

    expect(starter.curl).toContain("lang=en");
    expect(starter.curl).not.toMatch(/lang=en.*required/i);
    expect(starter.fetch).not.toMatch(/required/i);
  });

  it("returns the selected snippet text for the active format", () => {
    const starter = buildApiStarter(model());

    expect(starter.codeFor("curl")).toBe(starter.curl);
    expect(starter.codeFor("fetch")).toBe(starter.fetch);
    expect(starter.codeFor("curl")).not.toBe(starter.codeFor("fetch"));
  });
});
