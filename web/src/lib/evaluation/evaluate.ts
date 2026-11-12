import type {
  AccessEvaluationResult,
  DimensionResult,
  EvaluationObservation,
} from "@/lib/evaluation/contract";
import { EvaluationObservationSchema } from "@/lib/evaluation/contract";
import { sanitizeRequestParams } from "@/lib/evaluation/redact";
import {
  EVALUATION_RULE_VERSION,
  type EvalStatus,
} from "@/lib/evaluation/status";

function dim(
  status: EvalStatus,
  observed: string,
  explanation: string,
): DimensionResult {
  return { status, observed, explanation };
}

function httpDimension(obs: EvaluationObservation): DimensionResult {
  if (obs.httpStatus == null) {
    return dim("NOT_TESTED", "No HTTP status recorded", "Transport was not tested.");
  }
  if (obs.httpStatus >= 200 && obs.httpStatus < 300) {
    return dim(
      "PASS",
      `HTTP ${obs.httpStatus}`,
      "Transport succeeded. This is not application success.",
    );
  }
  if (obs.httpStatus >= 400) {
    return dim("FAIL", `HTTP ${obs.httpStatus}`, "Transport failed.");
  }
  return dim("UNKNOWN", `HTTP ${obs.httpStatus}`, "Unexpected HTTP status class.");
}

function applicationDimension(obs: EvaluationObservation): DimensionResult {
  if (obs.applicationOk == null) {
    return dim(
      "NOT_TESTED",
      obs.applicationNote ?? "No application-level check",
      "Application success was not assessed. HTTP status alone is insufficient.",
    );
  }
  if (obs.applicationOk) {
    return dim(
      "PASS",
      obs.applicationNote ?? "Application reported success",
      "Body/application status indicates success beyond HTTP.",
    );
  }
  return dim(
    "FAIL",
    obs.applicationNote ?? "Application reported failure",
    "HTTP may be 200 while the application payload indicates failure.",
  );
}

function formatDimension(obs: EvaluationObservation): DimensionResult {
  if (obs.bodyKind == null && obs.contentType == null) {
    return dim("NOT_TESTED", "No body/format evidence", "Format was not inspected.");
  }
  const expected = obs.expectedFormat;
  if (!expected) {
    return dim(
      "UNKNOWN",
      `content-type=${obs.contentType ?? "n/a"}; body=${obs.bodyKind ?? "n/a"}`,
      "Observed format recorded, but no expected format was declared.",
    );
  }
  if (obs.bodyKind === "html" && (expected === "json" || expected === "csv")) {
    return dim(
      "FAIL",
      `expected ${expected}, got HTML (${obs.contentType ?? "text/html"})`,
      "Declared machine format did not match the HTML body.",
    );
  }
  if (obs.bodyKind === expected || (expected === "geojson" && obs.bodyKind === "json")) {
    return dim(
      "PASS",
      `expected ${expected}, observed ${obs.bodyKind}`,
      "Observed body kind matches the expected format.",
    );
  }
  if (obs.bodyKind === "other" || obs.bodyKind === "empty") {
    return dim(
      "UNKNOWN",
      `expected ${expected}, observed ${obs.bodyKind}`,
      "Could not confirm format integrity from available evidence.",
    );
  }
  return dim(
    "FAIL",
    `expected ${expected}, observed ${obs.bodyKind}`,
    "Observed format does not match expected format.",
  );
}

function authDimension(obs: EvaluationObservation): DimensionResult {
  if (obs.authRequired == null) {
    return dim("NOT_TESTED", "Auth requirement unknown", "Authentication was not tested.");
  }
  if (!obs.authRequired) {
    return dim(
      "PASS",
      obs.authNote ?? "No auth required for this check",
      "Observation indicates no credentials were required.",
    );
  }
  if (obs.authSatisfied == null) {
    return dim(
      "UNKNOWN",
      obs.authNote ?? "Auth required; satisfaction unknown",
      "Insufficient evidence to judge authentication outcome.",
    );
  }
  if (obs.authSatisfied) {
    return dim(
      "PASS",
      obs.authNote ?? "Auth satisfied in local client",
      "Credentials were used locally (BYOK). KnowTheShape does not store them.",
    );
  }
  return dim(
    "FAIL",
    obs.authNote ?? "Auth required but not satisfied",
    "Authenticated call failed or credentials were missing.",
  );
}

function paramsDimension(obs: EvaluationObservation): DimensionResult {
  if (obs.requiredParamsPresent == null) {
    return dim(
      "NOT_TESTED",
      obs.requiredParamsNote ?? "Required params not assessed",
      "Parameter completeness was not tested.",
    );
  }
  if (obs.requiredParamsPresent) {
    return dim(
      "PASS",
      obs.requiredParamsNote ?? "Required params present",
      "Documented required parameters were supplied.",
    );
  }
  return dim(
    "FAIL",
    obs.requiredParamsNote ?? "Required params missing",
    "Missing required parameters produced an unusable or failing result.",
  );
}

function coverageDimension(obs: EvaluationObservation): DimensionResult {
  if (obs.coverageComplete == null && !obs.coverageNote) {
    return dim(
      "NOT_TESTED",
      "No coverage evidence",
      "Coverage completeness was not measured.",
    );
  }
  if (obs.coverageComplete === true) {
    return dim(
      "PASS",
      obs.coverageNote ?? "Coverage appears complete for the probed window",
      "Observation indicates the returned set matched the expected window.",
    );
  }
  if (obs.coverageComplete === false) {
    return dim(
      "PARTIAL",
      obs.coverageNote ?? "Partial coverage",
      "Default page or window is smaller than the documented total.",
    );
  }
  return dim(
    "UNKNOWN",
    obs.coverageNote ?? "Coverage note only",
    "Coverage note exists without a completeness determination.",
  );
}

function freshnessDimension(obs: EvaluationObservation): DimensionResult {
  if (!obs.freshnessTimestamp && obs.freshnessMaxAgeHours == null) {
    return dim(
      "NOT_TESTED",
      "No freshness probe recorded",
      "Freshness was not tested. Do not infer update cadence from marketing copy.",
    );
  }
  if (!obs.freshnessTimestamp) {
    return dim(
      "UNKNOWN",
      "No observation timestamp / freshness field",
      "A freshness policy was supplied, but no timestamp evidence was found.",
    );
  }
  if (obs.freshnessMaxAgeHours == null) {
    return dim(
      "UNKNOWN",
      `timestamp=${obs.freshnessTimestamp}`,
      "Freshness timestamp seen, but no max-age policy was supplied.",
    );
  }
  const observed = Date.parse(obs.freshnessTimestamp);
  const checked = Date.parse(obs.observedAt);
  if (Number.isNaN(observed) || Number.isNaN(checked)) {
    return dim("UNKNOWN", "Unparseable freshness timestamp", "Could not parse timestamps.");
  }
  const ageHours = (checked - observed) / (1000 * 60 * 60);
  if (ageHours <= obs.freshnessMaxAgeHours) {
    return dim(
      "PASS",
      `age≈${ageHours.toFixed(1)}h ≤ ${obs.freshnessMaxAgeHours}h`,
      "Freshness evidence is within the declared max age.",
    );
  }
  return dim(
    "FAIL",
    `age≈${ageHours.toFixed(1)}h > ${obs.freshnessMaxAgeHours}h`,
    "Freshness evidence is older than the declared max age.",
  );
}

function rollup(statuses: EvalStatus[]): EvalStatus {
  if (statuses.includes("FAIL")) return "FAIL";
  if (statuses.includes("PARTIAL")) return "PARTIAL";
  if (statuses.every((s) => s === "NOT_TESTED")) return "NOT_TESTED";
  if (statuses.includes("UNKNOWN") || statuses.includes("NOT_TESTED")) {
    if (statuses.some((s) => s === "PASS" || s === "PARTIAL")) return "PARTIAL";
    return "UNKNOWN";
  }
  return "PASS";
}

/**
 * Pure evaluator: maps a recorded observation to an Access Evaluation result.
 * Does not call publishers (no proxy). Callers supply evidence from local/BYOK checks.
 */
export function evaluateFromObservation(
  raw: EvaluationObservation,
): AccessEvaluationResult {
  const obs = EvaluationObservationSchema.parse(raw);
  const dimensions = {
    http: httpDimension(obs),
    application: applicationDimension(obs),
    format: formatDimension(obs),
    authentication: authDimension(obs),
    requiredParams: paramsDimension(obs),
    coverage: coverageDimension(obs),
    freshness: freshnessDimension(obs),
  };

  const overallStatus = rollup(
    Object.values(dimensions).map((d) => d.status),
  );

  return {
    sourceId: obs.sourceId,
    evaluatedAt: obs.observedAt,
    ruleVersion: EVALUATION_RULE_VERSION,
    targetUrl: obs.targetUrl,
    httpMethod: obs.httpMethod,
    requestParamsSanitized: sanitizeRequestParams(obs.requestParams),
    overallStatus,
    dimensions,
    responseSummary: [
      obs.httpStatus != null ? `HTTP ${obs.httpStatus}` : "HTTP n/a",
      obs.contentType ? `Content-Type ${obs.contentType}` : null,
      obs.applicationNote,
      obs.bodyKind ? `body=${obs.bodyKind}` : null,
    ]
      .filter(Boolean)
      .join(" · "),
  };
}
