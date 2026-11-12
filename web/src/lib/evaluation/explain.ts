import type { AccessEvaluationResult } from "@/lib/evaluation/contract";

export type EvaluationExplanation = {
  whatWasTested: string[];
  whatWasObserved: string[];
  whyStatus: string[];
  unknownOrUntested: string[];
  overallStatus: AccessEvaluationResult["overallStatus"];
  ruleVersion: string;
};

const LABELS: Record<keyof AccessEvaluationResult["dimensions"], string> = {
  http: "HTTP transport",
  application: "Application success",
  format: "Response format",
  authentication: "Authentication",
  requiredParams: "Required parameters",
  coverage: "Coverage",
  freshness: "Freshness",
};

export function explainEvaluation(
  result: AccessEvaluationResult,
): EvaluationExplanation {
  const whatWasTested: string[] = [];
  const whatWasObserved: string[] = [];
  const whyStatus: string[] = [];
  const unknownOrUntested: string[] = [];

  for (const [key, dim] of Object.entries(result.dimensions) as Array<
    [keyof AccessEvaluationResult["dimensions"], AccessEvaluationResult["dimensions"][keyof AccessEvaluationResult["dimensions"]]]
  >) {
    const label = LABELS[key];
    if (dim.status === "NOT_TESTED") {
      unknownOrUntested.push(`${label}: not tested — ${dim.explanation}`);
      continue;
    }
    if (dim.status === "UNKNOWN") {
      unknownOrUntested.push(`${label}: unknown — ${dim.explanation}`);
    }
    whatWasTested.push(label);
    whatWasObserved.push(`${label}: ${dim.observed} (${dim.status})`);
    whyStatus.push(`${label} → ${dim.status}: ${dim.explanation}`);
  }

  whyStatus.unshift(
    `Overall ${result.overallStatus} under rule ${result.ruleVersion}. HTTP success is never treated as application success.`,
  );

  return {
    whatWasTested,
    whatWasObserved,
    whyStatus,
    unknownOrUntested,
    overallStatus: result.overallStatus,
    ruleVersion: result.ruleVersion,
  };
}
