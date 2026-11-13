import { describe, expect, it } from "vitest";
import {
  getSourceById,
  isDetailAccessible,
  isPublicCatalogEntry,
  ledgerAppSuccessChip,
  ledgerFormatChip,
  publicLabel,
  searchSources,
  shortlistResultsCopy,
} from "@/lib/catalog";
import { SAMPLE_SOURCES } from "@/data/sample-sources";

describe("searchSources", () => {
  it("returns sample-labelled sources for a HK need", () => {
    const { results } = searchSources(SAMPLE_SOURCES, {
      q: "Hong Kong transport arrivals",
      limit: 5,
    });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((s) => s.recordKind === "sample")).toBe(true);
    expect(publicLabel(results[0]!)).toBe("Sample listing");
  });

  it("respects limit", () => {
    const { results, total } = searchSources(SAMPLE_SOURCES, {
      q: "Hong Kong",
      limit: 2,
    });
    expect(results.length).toBeLessThanOrEqual(2);
    expect(total).toBeGreaterThanOrEqual(results.length);
  });
});

describe("getSourceById", () => {
  it("finds HK-MOB-002", () => {
    const s = getSourceById(SAMPLE_SOURCES, "HK-MOB-002");
    expect(s?.name).toMatch(/Arrival/i);
  });
});

describe("publicLabel", () => {
  it("labels curated trust statuses", () => {
    const curated = { ...SAMPLE_SOURCES[0]!, recordKind: "curated" as const };
    expect(publicLabel(curated, "VERIFIED")).toBe("Verified");
    expect(publicLabel(curated, "STALE")).toBe("Stale");
    expect(publicLabel(curated, "OBSERVED")).toBe("Observed");
  });
});

describe("isPublicCatalogEntry T23", () => {
  it("excludes OBSERVED curated and unpublished HT-13-style rows", () => {
    const observed = {
      ...SAMPLE_SOURCES[0]!,
      id: "HK-LANDSD-CSDI-PORTAL",
      recordKind: "curated" as const,
      published: false,
      trustStatus: "OBSERVED" as const,
    };
    expect(isPublicCatalogEntry(observed)).toBe(false);
    const verifiedPublished = {
      ...observed,
      id: "HK-MTR-NEXTTRAIN",
      published: true,
      trustStatus: "VERIFIED" as const,
    };
    expect(isPublicCatalogEntry(verifiedPublished)).toBe(true);
  });
});

describe("O3 D2 / O1 Shape B visibility", () => {
  it("hides suspended sources from public list but allows detail", () => {
    const suspended = {
      ...SAMPLE_SOURCES[0]!,
      id: "HK-MTR-NEXTTRAIN",
      recordKind: "curated" as const,
      published: false,
      verificationSuspendedAt: "2026-11-13T00:00:00.000Z",
      trustStatus: "VERIFIED" as const,
    };
    expect(isPublicCatalogEntry(suspended)).toBe(false);
    expect(isDetailAccessible(suspended)).toBe(true);
    expect(publicLabel(suspended, "VERIFIED")).toBe("Verification suspended");
  });

  it("allows published STALE detail without Verified label", () => {
    const stale = {
      ...SAMPLE_SOURCES[0]!,
      id: "HK-STALE",
      recordKind: "curated" as const,
      published: true,
      trustStatus: "STALE" as const,
    };
    expect(isPublicCatalogEntry(stale)).toBe(false);
    expect(isDetailAccessible(stale)).toBe(true);
    expect(publicLabel(stale, "STALE")).toBe("Stale");
  });
});

describe("F15 shortlist copy", () => {
  it("uses sample chrome for sample-only results", () => {
    const copy = shortlistResultsCopy(
      SAMPLE_SOURCES.slice(0, 2).map((s) => ({
        ...s,
        trustStatus: "SAMPLE" as const,
      })),
    );
    expect(copy.sectionBlurb).toMatch(/sample labels/i);
  });

  it("uses mixed chrome when curated VERIFIED present", () => {
    const copy = shortlistResultsCopy([
      {
        ...SAMPLE_SOURCES[0]!,
        recordKind: "curated",
        trustStatus: "VERIFIED",
        published: true,
      },
    ]);
    expect(copy.sectionBlurb).not.toMatch(/all sample labels/i);
    expect(copy.heroCaveat).toMatch(/Verified means/i);
  });
});

describe("F18 E2 ledger chips", () => {
  it("does not substitute static PASS for curated PARTIAL ledger", () => {
    const chip = ledgerAppSuccessChip({
      ...SAMPLE_SOURCES[0]!,
      recordKind: "curated",
      evalAppSuccess: "PASS JSON",
      evaluationOverall: "PARTIAL",
    });
    expect(chip.text).toBe("PARTIAL");
    expect(chip.text).not.toBe("PASS JSON");
  });

  it("reports missing ledger evaluation honestly", () => {
    const chip = ledgerAppSuccessChip({
      ...SAMPLE_SOURCES[0]!,
      recordKind: "curated",
      evalAppSuccess: "PASS JSON",
      evaluationOverall: null,
    });
    expect(chip.text).toMatch(/No ledger evaluation/i);
  });

  it("does not use static format string when ledger format is present", () => {
    const text = ledgerFormatChip({
      ...SAMPLE_SOURCES[0]!,
      recordKind: "curated",
      evalFormatCheck: "JSON",
      evaluationFormat: "FAIL · text/html",
    });
    expect(text).toBe("FAIL · text/html");
    expect(text).not.toBe("JSON");
  });
});
