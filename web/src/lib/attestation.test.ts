import { describe, expect, it } from "vitest";
import {
  observationContentDigest,
  parseSealedObservation,
  type SealedObservation,
} from "@/lib/attestation";

function sealed(overrides: Partial<SealedObservation> = {}): SealedObservation {
  const observedAt = "2026-11-13T10:00:00.000Z";
  return parseSealedObservation({
    observationId: "obs-canon-001",
    observationActor: "operator@local",
    capturedAt: observedAt,
    sourceId: "HK-PUB-TEST",
    targetUrl: "https://example.com/api",
    httpMethod: "GET",
    requestParams: {},
    observedAt,
    httpStatus: 200,
    contentType: "application/json",
    bodyKind: "json",
    applicationOk: true,
    applicationNote: "payload ok",
    expectedFormat: "json",
    authRequired: false,
    authSatisfied: true,
    authNote: "No key",
    requiredParamsPresent: true,
    requiredParamsNote: "none",
    coverageComplete: null,
    coverageNote: null,
    freshnessTimestamp: observedAt,
    freshnessMaxAgeHours: 24,
    ...overrides,
  });
}

describe("observationContentDigest canonicalization", () => {
  it("yields the same digest when requestParams key order differs", () => {
    const a = sealed({
      requestParams: { zed: "1", alpha: "2", mid: { z: 1, a: 2 } },
    });
    const b = sealed({
      requestParams: { alpha: "2", mid: { a: 2, z: 1 }, zed: "1" },
    });
    expect(observationContentDigest(a)).toBe(observationContentDigest(b));
  });
});
