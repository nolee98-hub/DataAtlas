import { describe, expect, it } from "vitest";
import {
  deriveTrustStatus,
  runReusableForCheck,
  selectRepresentativeCheck,
  type CheckForTrust,
  type EvalRunForTrust,
  type SourceForTrust,
} from "./derive";

const NOW = new Date("2026-11-13T00:00:00.000Z");

function curatedSource(over: Partial<SourceForTrust> = {}): SourceForTrust {
  return {
    id: "HK-TEST",
    recordKind: "curated",
    docsUrl: "https://docs.example/a",
    licenceUrl: "https://terms.example/a",
    ...over,
  };
}

function validRun(over: Partial<EvalRunForTrust> = {}): EvalRunForTrust {
  return {
    id: "11111111-1111-1111-1111-111111111111",
    sourceId: "HK-TEST",
    recordKind: "curated",
    responseSummary: "ok",
    ruleVersion: "ae-1.0.0",
    dimensions: {},
    explanation: {},
    evaluatedAt: new Date("2026-11-12T00:00:00.000Z"),
    overallStatus: "PASS",
    ...over,
  };
}

function completeCheck(over: Partial<CheckForTrust> = {}): CheckForTrust {
  return {
    id: "22222222-2222-2222-2222-222222222222",
    sourceId: "HK-TEST",
    result: "complete",
    evaluationRunId: "11111111-1111-1111-1111-111111111111",
    freshUntil: new Date("2026-12-13T00:00:00.000Z"),
    freshnessClass: "periodic",
    checkedAt: new Date("2026-11-12T00:00:00.000Z"),
    createdAt: new Date("2026-11-12T00:00:00.000Z"),
    docsUrlSnapshot: "https://docs.example/a",
    licenceUrlSnapshot: "https://terms.example/a",
    ...over,
  };
}

describe("deriveTrustStatus", () => {
  it("sample source is always SAMPLE", () => {
    expect(
      deriveTrustStatus({
        source: curatedSource({ recordKind: "sample" }),
        checks: [],
        runs: [validRun()],
        now: NOW,
      }),
    ).toBe("SAMPLE");
  });

  it("T8 valid fresh complete is VERIFIED", () => {
    expect(
      deriveTrustStatus({
        source: curatedSource(),
        checks: [completeCheck()],
        runs: [validRun()],
        now: NOW,
      }),
    ).toBe("VERIFIED");
  });

  it("T9 expired complete only is STALE", () => {
    expect(
      deriveTrustStatus({
        source: curatedSource(),
        checks: [
          completeCheck({
            freshUntil: new Date("2026-11-01T00:00:00.000Z"),
          }),
        ],
        runs: [validRun()],
        now: NOW,
      }),
    ).toBe("STALE");
  });

  it("T11 FAIL evaluation still yields VERIFIED trust", () => {
    const status = deriveTrustStatus({
      source: curatedSource(),
      checks: [completeCheck()],
      runs: [validRun({ overallStatus: "FAIL" })],
      now: NOW,
    });
    expect(status).toBe("VERIFIED");
    expect(validRun({ overallStatus: "FAIL" }).overallStatus).toBe("FAIL");
  });

  it("T18 incomplete newer check does not demote fresh complete", () => {
    expect(
      deriveTrustStatus({
        source: curatedSource(),
        checks: [
          completeCheck({
            id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
            checkedAt: new Date("2026-11-10T00:00:00.000Z"),
          }),
          {
            ...completeCheck({
              id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
              result: "incomplete",
              evaluationRunId: null,
              freshUntil: null,
              freshnessClass: null,
              checkedAt: new Date("2026-11-12T12:00:00.000Z"),
            }),
          },
        ],
        runs: [validRun()],
        now: NOW,
      }),
    ).toBe("VERIFIED");
  });

  it("T19 prefers older fresh complete over newer expired", () => {
    expect(
      deriveTrustStatus({
        source: curatedSource(),
        checks: [
          completeCheck({
            id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
            checkedAt: new Date("2026-11-01T00:00:00.000Z"),
            freshUntil: new Date("2026-12-01T00:00:00.000Z"),
          }),
          completeCheck({
            id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
            checkedAt: new Date("2026-11-12T00:00:00.000Z"),
            freshUntil: new Date("2026-11-12T12:00:00.000Z"),
          }),
        ],
        runs: [validRun()],
        now: NOW,
      }),
    ).toBe("VERIFIED");
  });

  it("docs/terms drift demotes from VERIFIED", () => {
    expect(
      deriveTrustStatus({
        source: curatedSource({ docsUrl: "https://docs.example/changed" }),
        checks: [completeCheck()],
        runs: [validRun()],
        now: NOW,
      }),
    ).toBe("STALE");
  });

  it("F16: newer in-window drifted representative demotes even if older check matches", () => {
    const olderRun = validRun({
      id: "11111111-1111-1111-1111-111111111111",
    });
    const newerRun = validRun({
      id: "33333333-3333-3333-3333-333333333333",
      evaluatedAt: new Date("2026-11-12T12:00:00.000Z"),
    });
    expect(
      deriveTrustStatus({
        source: curatedSource({ docsUrl: "https://docs.example/live" }),
        checks: [
          completeCheck({
            id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
            evaluationRunId: olderRun.id,
            checkedAt: new Date("2026-11-01T00:00:00.000Z"),
            createdAt: new Date("2026-11-01T00:00:00.000Z"),
            freshUntil: new Date("2026-12-01T00:00:00.000Z"),
            docsUrlSnapshot: "https://docs.example/live",
            licenceUrlSnapshot: "https://terms.example/a",
          }),
          completeCheck({
            id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
            evaluationRunId: newerRun.id,
            checkedAt: new Date("2026-11-12T00:00:00.000Z"),
            createdAt: new Date("2026-11-12T00:00:00.000Z"),
            freshUntil: new Date("2026-12-12T00:00:00.000Z"),
            docsUrlSnapshot: "https://docs.example/old",
            licenceUrlSnapshot: "https://terms.example/a",
          }),
        ],
        runs: [olderRun, newerRun],
        now: NOW,
      }),
    ).toBe("STALE");
  });

  it("OBSERVED when curated run exists without complete check", () => {
    expect(
      deriveTrustStatus({
        source: curatedSource(),
        checks: [],
        runs: [validRun()],
        now: NOW,
      }),
    ).toBe("OBSERVED");
  });
});

describe("selectRepresentativeCheck / tie-break", () => {
  it("orders by checked_at then created_at then id", () => {
    const a = completeCheck({
      id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
      checkedAt: new Date("2026-11-12T00:00:00.000Z"),
      createdAt: new Date("2026-11-12T00:00:00.000Z"),
    });
    const b = completeCheck({
      id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
      checkedAt: new Date("2026-11-12T00:00:00.000Z"),
      createdAt: new Date("2026-11-12T01:00:00.000Z"),
    });
    expect(selectRepresentativeCheck([a, b], NOW)?.id).toBe(b.id);
  });
});

describe("runReusableForCheck", () => {
  it("T20 rejects run older than ttl/2 before checked_at", () => {
    expect(
      runReusableForCheck({
        evaluatedAt: new Date("2026-01-01T00:00:00.000Z"),
        checkedAt: new Date("2026-11-13T00:00:00.000Z"),
        freshnessClass: "realtime",
      }),
    ).toBe(false);
  });
});
