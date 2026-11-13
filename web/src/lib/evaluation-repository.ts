import { asc, eq } from "drizzle-orm";
import * as schema from "@/db/schema";
import type { CatalogDb } from "@/lib/catalog-repository";
import type {
  AccessEvaluationResult,
  EvaluationObservation,
} from "@/lib/evaluation/contract";
import { compareEvaluations } from "@/lib/evaluation/compare";
import { evaluateFromObservation } from "@/lib/evaluation/evaluate";
import { explainEvaluation } from "@/lib/evaluation/explain";
import { redactSecrets } from "@/lib/evaluation/redact";

export type StoredEvaluationRun = {
  id: string;
  sourceId: string;
  recordKind: string;
  result: AccessEvaluationResult;
  explanation: ReturnType<typeof explainEvaluation>;
  comparedToPrevious: ReturnType<typeof compareEvaluations> | null;
};

export function createEvaluationRepository(db: CatalogDb) {
  return {
    async listForSource(sourceId: string): Promise<StoredEvaluationRun[]> {
      const rows = await db
        .select()
        .from(schema.evaluationRuns)
        .where(eq(schema.evaluationRuns.sourceId, sourceId))
        .orderBy(asc(schema.evaluationRuns.evaluatedAt));

      const mapped: StoredEvaluationRun[] = rows.map((row) => {
        const full: AccessEvaluationResult = {
          sourceId: row.sourceId,
          evaluatedAt: row.evaluatedAt.toISOString(),
          ruleVersion: row.ruleVersion,
          targetUrl: row.targetUrl,
          httpMethod: row.httpMethod,
          requestParamsSanitized: (row.requestParamsSanitized ??
            {}) as Record<string, unknown>,
          overallStatus: row.overallStatus as AccessEvaluationResult["overallStatus"],
          dimensions: row.dimensions as AccessEvaluationResult["dimensions"],
          responseSummary: row.responseSummary,
        };
        return {
          id: row.id,
          sourceId: row.sourceId,
          recordKind: row.recordKind,
          result: full,
          explanation:
            (row.explanation as ReturnType<typeof explainEvaluation>) ??
            explainEvaluation(full),
          comparedToPrevious: null,
        };
      });

      for (let i = 0; i < mapped.length; i++) {
        if (i === 0) continue;
        mapped[i]!.comparedToPrevious = compareEvaluations(
          mapped[i - 1]!.result,
          mapped[i]!.result,
        );
      }

      return mapped;
    },

    async latestForSource(
      sourceId: string,
    ): Promise<StoredEvaluationRun | undefined> {
      const all = await this.listForSource(sourceId);
      return all[all.length - 1];
    },

    async insertFromObservation(
      observation: EvaluationObservation,
      recordKind: "sample" | "curated" = "sample",
    ): Promise<AccessEvaluationResult & { id: string }> {
      const safeObs: EvaluationObservation = {
        ...observation,
        requestParams: redactSecrets(observation.requestParams ?? {}),
        applicationNote: observation.applicationNote
          ? String(
              redactSecrets({ note: observation.applicationNote }).note,
            )
          : null,
        authNote: observation.authNote
          ? String(redactSecrets({ note: observation.authNote }).note)
          : null,
      };
      const result = evaluateFromObservation(safeObs);
      const explanation = explainEvaluation(result);

      const [row] = await db
        .insert(schema.evaluationRuns)
        .values({
          sourceId: result.sourceId,
          targetUrl: result.targetUrl,
          httpMethod: result.httpMethod,
          requestParamsSanitized: result.requestParamsSanitized,
          evaluatedAt: new Date(result.evaluatedAt),
          httpStatus:
            safeObs.httpStatus != null ? String(safeObs.httpStatus) : null,
          contentType: safeObs.contentType,
          applicationResult: result.dimensions.application.status,
          responseSummary: result.responseSummary,
          ruleVersion: result.ruleVersion,
          overallStatus: result.overallStatus,
          dimensions: result.dimensions,
          explanation,
          recordKind,
        })
        .returning();

      if (!row?.id) {
        throw new Error("evaluation run insert did not return id");
      }

      return { ...result, id: row.id };
    },
  };
}

export type EvaluationRepository = ReturnType<typeof createEvaluationRepository>;
