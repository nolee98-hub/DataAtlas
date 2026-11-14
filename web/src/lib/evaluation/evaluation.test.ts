import { describe, expect, it } from "vitest";
import { SAMPLE_EVALUATION_OBSERVATIONS } from "@/data/sample-evaluation-observations";
import { SAMPLE_SOURCES } from "@/data/sample-sources";
import { compareEvaluations } from "@/lib/evaluation/compare";
import { evaluateFromObservation } from "@/lib/evaluation/evaluate";
import { explainEvaluation } from "@/lib/evaluation/explain";
import { redactSecrets } from "@/lib/evaluation/redact";
import { EVALUATION_RULE_VERSION } from "@/lib/evaluation/status";
import type { EvaluationObservation } from "@/lib/evaluation/contract";

function baseObs(
  overrides: Partial<EvaluationObservation> = {},
): EvaluationObservation {
  return {
    sourceId: "HK-MOB-002",
    targetUrl: "https://api.sample-data.test/hk/arrivals",
    httpMethod: "GET",
    requestParams: { route: "1" },
    observedAt: "2026-11-12T12:00:00.000Z",
    httpStatus: 200,
    contentType: "application/json",
    bodyKind: "json",
    applicationOk: true,
    applicationNote: "OK",
    expectedFormat: "json",
    authRequired: true,
    authSatisfied: true,
    authNote: "key present in local client only",
    requiredParamsPresent: true,
    requiredParamsNote: "route provided",
    coverageNote: null,
    freshnessTimestamp: "2026-11-12T11:55:00.000Z",
    freshnessMaxAgeHours: 24,
    ...overrides,
  };
}

describe("evaluateFromObservation (E1)", () => {
  it("treats HTTP 200 with application failure as FAIL for application", () => {
    const result = evaluateFromObservation(
      baseObs({
        httpStatus: 200,
        applicationOk: false,
        applicationNote: "error code in JSON body",
      }),
    );
    expect(result.dimensions.http.status).toBe("PASS");
    expect(result.dimensions.application.status).toBe("FAIL");
    expect(result.overallStatus).toBe("FAIL");
    expect(result.ruleVersion).toBe(EVALUATION_RULE_VERSION);
  });

  it("flags HTTP 200 HTML when CSV/JSON expected as FAIL for format", () => {
    const result = evaluateFromObservation(
      baseObs({
        httpStatus: 200,
        contentType: "text/html",
        bodyKind: "html",
        expectedFormat: "csv",
        applicationOk: null,
        applicationNote: null,
      }),
    );
    expect(result.dimensions.http.status).toBe("PASS");
    expect(result.dimensions.format.status).toBe("FAIL");
  });

  it("fails when required parameters are missing", () => {
    const result = evaluateFromObservation(
      baseObs({
        requiredParamsPresent: false,
        requiredParamsNote: "route omitted",
        applicationOk: false,
      }),
    );
    expect(result.dimensions.requiredParams.status).toBe("FAIL");
  });

  it("fails authentication when required and not satisfied", () => {
    const result = evaluateFromObservation(
      baseObs({
        authRequired: true,
        authSatisfied: false,
        authNote: "STATUS 100 / missing appId",
        applicationOk: false,
      }),
    );
    expect(result.dimensions.authentication.status).toBe("FAIL");
  });

  it("marks partial pagination as PARTIAL for coverage", () => {
    const result = evaluateFromObservation(
      baseObs({
        coverageNote: "returned 100 of 244426 without paging",
        coverageComplete: false,
      }),
    );
    expect(result.dimensions.coverage.status).toBe("PARTIAL");
  });

  it("uses UNKNOWN when freshness policy exists but timestamp evidence is missing", () => {
    const result = evaluateFromObservation(
      baseObs({
        freshnessTimestamp: null,
        freshnessMaxAgeHours: 24,
      }),
    );
    expect(result.dimensions.freshness.status).toBe("UNKNOWN");
  });

  it("uses NOT_TESTED when observation fields are absent", () => {
    const result = evaluateFromObservation(
      baseObs({
        httpStatus: null,
        contentType: null,
        bodyKind: null,
        expectedFormat: null,
        applicationOk: null,
        applicationNote: null,
        authRequired: null,
        authSatisfied: null,
        authNote: null,
        requiredParamsPresent: null,
        requiredParamsNote: null,
        coverageNote: null,
        coverageComplete: null,
        freshnessTimestamp: null,
        freshnessMaxAgeHours: null,
      }),
    );
    expect(result.dimensions.http.status).toBe("NOT_TESTED");
    expect(result.dimensions.application.status).toBe("NOT_TESTED");
    expect(result.overallStatus).toBe("NOT_TESTED");
  });
});

describe("redactSecrets (E2)", () => {
  it("strips api keys, tokens and passwords from params and notes", () => {
    const redacted = redactSecrets({
      route: "12",
      apiKey: "secret-key-value",
      Authorization: "Bearer abc.def",
      password: "hunter2",
      token: "tok_123",
      note: "use key=abc123 and token=xyz",
    });
    expect(JSON.stringify(redacted)).not.toMatch(/secret-key-value|hunter2|abc\.def|tok_123|abc123|xyz/);
    expect(redacted.apiKey).toBe("[REDACTED]");
    expect(redacted.route).toBe("12");
  });
});

describe("compareEvaluations (E3)", () => {
  it("reports dimension changes between two comparable runs", () => {
    const a = evaluateFromObservation(baseObs({ applicationOk: true }));
    const b = evaluateFromObservation(
      baseObs({
        observedAt: "2026-11-13T12:00:00.000Z",
        applicationOk: false,
        applicationNote: "app fail",
      }),
    );
    const diff = compareEvaluations(a, b);
    expect(diff.comparable).toBe(true);
    expect(diff.changes.some((c) => c.dimension === "application")).toBe(true);
  });

  it("marks runs with different rule versions as not directly comparable", () => {
    const a = evaluateFromObservation(baseObs());
    const b = { ...evaluateFromObservation(baseObs()), ruleVersion: "ae-0.9.0" };
    const diff = compareEvaluations(a, b);
    expect(diff.comparable).toBe(false);
    expect(diff.reason).toMatch(/rule/i);
  });
});

describe("explainEvaluation (E4)", () => {
  it("explains tested, observed, why, and unknowns", () => {
    const result = evaluateFromObservation(
      baseObs({
        httpStatus: 200,
        applicationOk: false,
        applicationNote: "fail JSON",
        freshnessTimestamp: null,
      }),
    );
    const explanation = explainEvaluation(result);
    expect(explanation.whatWasTested.length).toBeGreaterThan(0);
    expect(explanation.whatWasObserved.length).toBeGreaterThan(0);
    expect(explanation.whyStatus.length).toBeGreaterThan(0);
    expect(explanation.unknownOrUntested.some((u) => /freshness/i.test(u))).toBe(
      true,
    );
  });
});

describe("sample evaluation fixtures", () => {
  it("gives every sample source at least one illustrative observation", () => {
    const covered = new Set(
      SAMPLE_EVALUATION_OBSERVATIONS.map((obs) => obs.sourceId),
    );
    for (const source of SAMPLE_SOURCES) {
      expect(covered.has(source.id), source.id).toBe(true);
    }
  });

  it("scores the four previously uncovered samples without a live host", () => {
    const ids = ["ID-COM-023", "TH-CLI-006", "PH-PUB-011", "MY-BIZ-004"];
    for (const id of ids) {
      const obs = SAMPLE_EVALUATION_OBSERVATIONS.find((row) => row.sourceId === id);
      expect(obs, id).toBeDefined();
      expect(obs!.targetUrl).toMatch(/^https:\/\/api\.sample-data\.test\//);
      const result = evaluateFromObservation(obs!);
      expect(result.sourceId).toBe(id);
      expect(result.overallStatus).not.toBe("NOT_TESTED");
    }
  });
});
