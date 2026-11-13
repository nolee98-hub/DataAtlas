/**
 * Local setup: migrate + seed sample catalog + sample evaluation runs.
 * Never deletes curated evaluation_runs or curated verification_checks.
 */
import { inArray, eq, sql } from "drizzle-orm";
import { createPgliteRaw, createDb } from "@/db/client";
import { applySqlMigrations } from "@/db/migrate-sql";
import { SAMPLE_SOURCES } from "@/data/sample-sources";
import { SAMPLE_EVALUATION_OBSERVATIONS } from "@/data/sample-evaluation-observations";
import { sourceToInsert } from "@/db/mappers";
import * as schema from "@/db/schema";
import { createEvaluationRepository } from "@/lib/evaluation-repository";
import { validatePostMigration } from "@/db/post-migration-validate";

async function main() {
  if (!process.env.DATABASE_URL?.trim()) {
    const raw = await createPgliteRaw();
    try {
      await applySqlMigrations(raw);
      console.log("Applied SQL migrations to PGlite.");
    } finally {
      await raw.close();
    }
  } else {
    console.log(
      "DATABASE_URL set — ensure drizzle-kit migrate / SQL migrations have been applied.",
    );
  }

  const handle = await createDb();
  try {
    await validatePostMigration(handle.db);

    for (const source of SAMPLE_SOURCES) {
      await handle.db
        .insert(schema.sources)
        .values(sourceToInsert(source))
        .onConflictDoUpdate({
          target: schema.sources.id,
          set: {
            ...sourceToInsert(source),
            updatedAt: sql`now()`,
          },
        });
    }

    const sampleIds = SAMPLE_SOURCES.map((s) => s.id);

    const sampleRuns = await handle.db
      .select({ id: schema.evaluationRuns.id })
      .from(schema.evaluationRuns)
      .where(eq(schema.evaluationRuns.recordKind, "sample"));
    const sampleRunIds = sampleRuns.map((r) => r.id);

    if (sampleRunIds.length > 0) {
      await handle.db
        .delete(schema.verificationChecks)
        .where(inArray(schema.verificationChecks.evaluationRunId, sampleRunIds));
    }

    if (sampleIds.length > 0) {
      await handle.db
        .delete(schema.verificationChecks)
        .where(inArray(schema.verificationChecks.sourceId, sampleIds));
    }

    await handle.db
      .delete(schema.evaluationRuns)
      .where(eq(schema.evaluationRuns.recordKind, "sample"));

    const evalRepo = createEvaluationRepository(handle.db);
    for (const obs of SAMPLE_EVALUATION_OBSERVATIONS) {
      await evalRepo.insertFromObservation(obs, "sample");
    }

    console.log(
      `Setup complete: ${SAMPLE_SOURCES.length} sample sources, ${SAMPLE_EVALUATION_OBSERVATIONS.length} sample evaluation runs on ${handle.kind}. Curated evidence preserved.`,
    );
  } finally {
    await handle.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
