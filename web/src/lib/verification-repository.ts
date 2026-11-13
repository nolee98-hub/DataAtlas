import { asc, eq } from "drizzle-orm";
import * as schema from "@/db/schema";
import type { CatalogDb } from "@/lib/catalog-repository";
import {
  freshUntil,
  isValidEvaluationRow,
  runReusableForCheck,
  type FreshnessClass,
} from "@/lib/trust/derive";

export class VerificationInsertError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "VerificationInsertError";
  }
}

export type CompleteCheckInput = {
  sourceId: string;
  evaluationRunId: string;
  checkedAt?: Date;
  checkedBy: string;
  freshnessClass: FreshnessClass;
  publisherIdentityOk: boolean;
  docsUrlRecorded: boolean;
  docsUrlSnapshot: string;
  licenceReviewed: boolean;
  licenceUrlSnapshot: string;
  licenceNotesSnapshot: string;
  evidenceNotes?: string;
  freshUntilOverride?: Date;
};

export function createVerificationRepository(db: CatalogDb) {
  return {
    async listForSource(sourceId: string) {
      return db
        .select()
        .from(schema.verificationChecks)
        .where(eq(schema.verificationChecks.sourceId, sourceId))
        .orderBy(asc(schema.verificationChecks.checkedAt));
    },

    async insertCompleteCheck(input: CompleteCheckInput) {
      const [source] = await db
        .select()
        .from(schema.sources)
        .where(eq(schema.sources.id, input.sourceId))
        .limit(1);
      if (!source) throw new VerificationInsertError("source not found");
      if (source.recordKind === "sample") {
        throw new VerificationInsertError("sample sources cannot be verified");
      }

      const [run] = await db
        .select()
        .from(schema.evaluationRuns)
        .where(eq(schema.evaluationRuns.id, input.evaluationRunId))
        .limit(1);
      if (!run) throw new VerificationInsertError("evaluation run not found");
      if (run.sourceId !== input.sourceId) {
        throw new VerificationInsertError("cross-source evaluation run rejected");
      }
      if (run.recordKind === "sample") {
        throw new VerificationInsertError("sample evaluation run rejected");
      }
      if (
        !isValidEvaluationRow({
          id: run.id,
          sourceId: run.sourceId,
          recordKind: run.recordKind,
          responseSummary: run.responseSummary,
          ruleVersion: run.ruleVersion,
          dimensions: run.dimensions,
          explanation: run.explanation,
          evaluatedAt: run.evaluatedAt,
        })
      ) {
        throw new VerificationInsertError("invalid evaluation run");
      }

      const checkedAt = input.checkedAt ?? new Date();
      if (
        !runReusableForCheck({
          evaluatedAt: run.evaluatedAt,
          checkedAt,
          freshnessClass: input.freshnessClass,
        })
      ) {
        throw new VerificationInsertError("evaluation run too old for reuse");
      }

      if (
        !input.publisherIdentityOk ||
        !input.docsUrlRecorded ||
        !input.licenceReviewed ||
        !input.docsUrlSnapshot.trim() ||
        !input.licenceUrlSnapshot.trim()
      ) {
        throw new VerificationInsertError("Bar B fields incomplete");
      }

      const classCap = freshUntil(checkedAt, input.freshnessClass);
      const until = input.freshUntilOverride ?? classCap;
      if (until.getTime() <= checkedAt.getTime()) {
        throw new VerificationInsertError("fresh_until must be after checked_at");
      }
      if (until.getTime() > classCap.getTime()) {
        throw new VerificationInsertError(
          "fresh_until override cannot exceed class TTL",
        );
      }

      const [row] = await db
        .insert(schema.verificationChecks)
        .values({
          sourceId: input.sourceId,
          checkedAt,
          checkedBy: input.checkedBy,
          scope: "curation_v1",
          result: "complete",
          evaluationRunId: input.evaluationRunId,
          publisherIdentityOk: true,
          docsUrlRecorded: true,
          docsUrlSnapshot: input.docsUrlSnapshot,
          licenceReviewed: true,
          licenceUrlSnapshot: input.licenceUrlSnapshot,
          licenceNotesSnapshot: input.licenceNotesSnapshot,
          freshnessClass: input.freshnessClass,
          freshUntil: until,
          evidenceNotes: input.evidenceNotes ?? null,
        })
        .returning();

      return row!;
    },
  };
}

export type VerificationRepository = ReturnType<
  typeof createVerificationRepository
>;
