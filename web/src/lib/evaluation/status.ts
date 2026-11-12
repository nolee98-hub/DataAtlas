import { z } from "zod";

/** Explicit Access Evaluation statuses (Increment 3 / E1). */
export const EvalStatusSchema = z.enum([
  "PASS",
  "FAIL",
  "PARTIAL",
  "UNKNOWN",
  "NOT_TESTED",
]);

export type EvalStatus = z.infer<typeof EvalStatusSchema>;

export const EVALUATION_RULE_VERSION = "ae-1.0.0";
