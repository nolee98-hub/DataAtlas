import type { AccessEvaluationResult } from "@/lib/evaluation/contract";
import type { EvalStatus } from "@/lib/evaluation/status";

export type EvaluationChange = {
  dimension: keyof AccessEvaluationResult["dimensions"] | "overall";
  from: EvalStatus;
  to: EvalStatus;
};

export type EvaluationComparison = {
  comparable: boolean;
  reason?: string;
  changes: EvaluationChange[];
};

/**
 * Compare two evaluation runs. Not comparable when rule versions or core
 * probe conditions (method/URL) differ.
 */
export function compareEvaluations(
  previous: AccessEvaluationResult,
  next: AccessEvaluationResult,
): EvaluationComparison {
  if (previous.ruleVersion !== next.ruleVersion) {
    return {
      comparable: false,
      reason: `Evaluation rule versions differ (${previous.ruleVersion} vs ${next.ruleVersion}).`,
      changes: [],
    };
  }
  if (previous.targetUrl !== next.targetUrl || previous.httpMethod !== next.httpMethod) {
    return {
      comparable: false,
      reason: "Target URL or HTTP method differs; conditions are not the same.",
      changes: [],
    };
  }

  const changes: EvaluationChange[] = [];
  if (previous.overallStatus !== next.overallStatus) {
    changes.push({
      dimension: "overall",
      from: previous.overallStatus,
      to: next.overallStatus,
    });
  }
  for (const key of Object.keys(previous.dimensions) as Array<
    keyof AccessEvaluationResult["dimensions"]
  >) {
    const from = previous.dimensions[key].status;
    const to = next.dimensions[key].status;
    if (from !== to) {
      changes.push({ dimension: key, from, to });
    }
  }

  return { comparable: true, changes };
}
