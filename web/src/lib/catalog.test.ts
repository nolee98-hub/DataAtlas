import { describe, expect, it } from "vitest";
import { SAMPLE_SOURCES } from "@/data/sample-sources";
import { getSourceById, publicLabel, searchSources } from "@/lib/catalog";
import { canDisplayAsVerified } from "@/lib/verification";

describe("searchSources", () => {
  it("finds Hong Kong transport arrivals and keeps sample labels", () => {
    const { results, total } = searchSources(SAMPLE_SOURCES, {
      q: "Hong Kong transport arrivals",
      limit: 5,
    });
    expect(total).toBeGreaterThan(0);
    expect(results.some((s) => s.id === "HK-MOB-002")).toBe(true);
    expect(results.every((s) => s.recordKind === "sample")).toBe(true);
    expect(publicLabel(results[0]!)).toBe("Sample listing");
  });

  it("filters by access model", () => {
    const { results } = searchSources(SAMPLE_SOURCES, {
      access: ["Commercial"],
      limit: 10,
    });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((s) => s.access === "Commercial")).toBe(true);
  });

  it("caps shortlist at five", () => {
    const { results, total } = searchSources(SAMPLE_SOURCES, { limit: 5 });
    expect(total).toBe(SAMPLE_SOURCES.length);
    expect(results.length).toBe(5);
  });
});

describe("getSourceById", () => {
  it("returns Access Evaluation fields on Japan population sample", () => {
    const s = getSourceById(SAMPLE_SOURCES, "JP-PUB-014");
    expect(s?.evalRequiredParams.toLowerCase()).toContain("appid");
    expect(s?.connectionGuide.toLowerCase()).toContain("knowtheshape");
  });
});

describe("canDisplayAsVerified", () => {
  it("never verifies a sample record without a passing check", () => {
    const sample = SAMPLE_SOURCES[0]!;
    expect(canDisplayAsVerified(sample)).toBe(false);
    expect(
      canDisplayAsVerified({ ...sample, recordKind: "verified" }, false),
    ).toBe(false);
    expect(
      canDisplayAsVerified({ ...sample, recordKind: "verified" }, true),
    ).toBe(true);
  });
});
