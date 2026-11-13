import { and, eq, isNull, or } from "drizzle-orm";
import type { CatalogDb } from "@/lib/catalog-repository";
import * as schema from "@/db/schema";

/**
 * Fail closed if ledger rows violate Bar B complete-row integrity.
 * Does not create or require VERIFIED sources.
 */
export async function validatePostMigration(db: CatalogDb): Promise<void> {
  const sampleComplete = await db
    .select({ id: schema.verificationChecks.id })
    .from(schema.verificationChecks)
    .innerJoin(
      schema.evaluationRuns,
      eq(schema.verificationChecks.evaluationRunId, schema.evaluationRuns.id),
    )
    .where(
      and(
        eq(schema.verificationChecks.result, "complete"),
        eq(schema.evaluationRuns.recordKind, "sample"),
      ),
    );

  if (sampleComplete.length > 0) {
    throw new Error(
      `post-migration validation failed: complete check references sample run (${sampleComplete.length})`,
    );
  }

  const badComplete = await db
    .select({ id: schema.verificationChecks.id })
    .from(schema.verificationChecks)
    .where(
      and(
        eq(schema.verificationChecks.result, "complete"),
        or(
          isNull(schema.verificationChecks.evaluationRunId),
          isNull(schema.verificationChecks.freshUntil),
          isNull(schema.verificationChecks.freshnessClass),
        ),
      ),
    );

  if (badComplete.length > 0) {
    throw new Error(
      `post-migration validation failed: incomplete complete-rows (${badComplete.length})`,
    );
  }
}
