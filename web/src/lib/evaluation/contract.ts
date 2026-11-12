import { z } from "zod";
import { EvalStatusSchema } from "@/lib/evaluation/status";

export const EvaluationObservationSchema = z.object({
  sourceId: z.string().min(1),
  targetUrl: z.string().min(1),
  httpMethod: z.enum(["GET", "HEAD", "POST"]).default("GET"),
  requestParams: z.record(z.string(), z.unknown()).default({}),
  observedAt: z.string().datetime(),
  httpStatus: z.number().int().nullable(),
  contentType: z.string().nullable(),
  bodyKind: z.enum(["json", "csv", "html", "xml", "other", "empty"]).nullable(),
  applicationOk: z.boolean().nullable(),
  applicationNote: z.string().nullable(),
  expectedFormat: z.enum(["json", "csv", "geojson", "xml", "other"]).nullable(),
  authRequired: z.boolean().nullable(),
  authSatisfied: z.boolean().nullable(),
  authNote: z.string().nullable(),
  requiredParamsPresent: z.boolean().nullable(),
  requiredParamsNote: z.string().nullable(),
  coverageComplete: z.boolean().nullable().optional(),
  coverageNote: z.string().nullable(),
  freshnessTimestamp: z.string().nullable(),
  freshnessMaxAgeHours: z.number().nullable(),
});

export type EvaluationObservation = z.infer<typeof EvaluationObservationSchema>;

export const DimensionResultSchema = z.object({
  status: EvalStatusSchema,
  observed: z.string(),
  explanation: z.string(),
});

export type DimensionResult = z.infer<typeof DimensionResultSchema>;

export const AccessEvaluationResultSchema = z.object({
  sourceId: z.string(),
  evaluatedAt: z.string(),
  ruleVersion: z.string(),
  targetUrl: z.string(),
  httpMethod: z.string(),
  requestParamsSanitized: z.record(z.string(), z.unknown()),
  overallStatus: EvalStatusSchema,
  dimensions: z.object({
    http: DimensionResultSchema,
    application: DimensionResultSchema,
    format: DimensionResultSchema,
    authentication: DimensionResultSchema,
    requiredParams: DimensionResultSchema,
    coverage: DimensionResultSchema,
    freshness: DimensionResultSchema,
  }),
  responseSummary: z.string(),
});

export type AccessEvaluationResult = z.infer<typeof AccessEvaluationResultSchema>;
