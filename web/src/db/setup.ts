/**
 * Local setup: migrate (PGlite or note Postgres) + seed sample catalog + evaluation runs.
 * Usage: npx tsx src/db/setup.ts
 */
import { createPgliteRaw, createDb } from "@/db/client";
import { applySqlMigrations } from "@/db/migrate-sql";
import { SAMPLE_SOURCES } from "@/data/sample-sources";
import { SAMPLE_EVALUATION_OBSERVATIONS } from "@/data/sample-evaluation-observations";
import { sourceToInsert } from "@/db/mappers";
import * as schema from "@/db/schema";
import { createEvaluationRepository } from "@/lib/evaluation-repository";
import { sql } from "drizzle-orm";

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
      "DATABASE_URL set — ensure drizzle-kit migrate has been run against Postgres.",
    );
  }

  const handle = await createDb();
  try {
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

    // Re-seed illustrative evaluation evidence (sample only).
    await handle.db.delete(schema.evaluationRuns);
    const evalRepo = createEvaluationRepository(handle.db);
    for (const obs of SAMPLE_EVALUATION_OBSERVATIONS) {
      await evalRepo.insertFromObservation(obs, "sample");
    }

    console.log(
      `Setup complete: ${SAMPLE_SOURCES.length} sample sources, ${SAMPLE_EVALUATION_OBSERVATIONS.length} evaluation runs on ${handle.kind}.`,
    );
  } finally {
    await handle.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
