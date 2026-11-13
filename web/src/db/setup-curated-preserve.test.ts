import { describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { eq } from "drizzle-orm";
import path from "node:path";
import { applySqlMigrations } from "@/db/migrate-sql";
import * as schema from "@/db/schema";
import { createEvaluationRepository } from "@/lib/evaluation-repository";
import { createVerificationRepository } from "@/lib/verification-repository";

describe("db setup preserves curated evidence", () => {
  it("keeps curated run and complete check across sample reseeds", async () => {
    const client = new PGlite();
    const asMigrator = {
      exec: (sql: string) => client.exec(sql),
      query: async (sql: string, params?: unknown[]) => {
        const r = await client.query(sql, params);
        return { rows: r.rows as Array<Record<string, unknown>> };
      },
    };
    await applySqlMigrations(
      asMigrator,
      path.join(process.cwd(), "drizzle"),
    );
    const db = drizzle(client, { schema });

    await db.insert(schema.sources).values({
      id: "HK-CURATED-TEST",
      name: "Curated Test",
      providerName: "Test",
      country: "Hong Kong",
      region: "East Asia",
      category: "Public data",
      access: "Open",
      price: "Open",
      auth: "None",
      coverage: "Test",
      freshness: "Test",
      format: "JSON",
      description: "Curated test source",
      recordKind: "curated",
      docsUrl: "https://docs.example/test",
      licenceUrl: "https://terms.example/test",
      licenceNotes: "allowed with conditions",
      publisherAuthorityUrl: "https://publisher.example",
      useCase: "test",
      howToStart: "test",
      accessClarity: "open",
      docsClarity: "ok",
      evalHttpNote: "ok",
      evalAppSuccess: "ok",
      evalFormatCheck: "ok",
      evalRequiredParams: "none",
      evalFreshnessEvidence: "ok",
      evalLastChecked: "2026-11-13",
      knownFailure: "none",
      connectionGuide: "BYOK",
      published: false,
      tags: [],
    });

    const evalRepo = createEvaluationRepository(db);
    await evalRepo.insertFromObservation(
      {
        sourceId: "HK-CURATED-TEST",
        targetUrl: "https://example.test/data",
        httpMethod: "GET",
        requestParams: {},
        observedAt: new Date().toISOString(),
        httpStatus: 200,
        contentType: "application/json",
        bodyKind: "json",
        applicationOk: true,
        applicationNote: "ok",
        expectedFormat: "json",
        authRequired: false,
        authSatisfied: true,
        authNote: null,
        requiredParamsPresent: true,
        requiredParamsNote: "none",
        coverageNote: "ok",
        freshnessTimestamp: null,
        freshnessMaxAgeHours: null,
      },
      "curated",
    );

    const runs = await db
      .select()
      .from(schema.evaluationRuns)
      .where(eq(schema.evaluationRuns.sourceId, "HK-CURATED-TEST"));
    expect(runs.length).toBe(1);

    const verify = createVerificationRepository(db);
    await verify.insertCompleteCheck({
      sourceId: "HK-CURATED-TEST",
      evaluationRunId: runs[0]!.id,
      checkedBy: "test",
      freshnessClass: "periodic",
      publisherIdentityOk: true,
      docsUrlRecorded: true,
      docsUrlSnapshot: "https://docs.example/test",
      licenceReviewed: true,
      licenceUrlSnapshot: "https://terms.example/test",
      licenceNotesSnapshot: "allowed with conditions",
    });

    // Simulate sample-only reseed (not deleting curated)
    await db
      .delete(schema.evaluationRuns)
      .where(eq(schema.evaluationRuns.recordKind, "sample"));

    const afterRuns = await db
      .select()
      .from(schema.evaluationRuns)
      .where(eq(schema.evaluationRuns.sourceId, "HK-CURATED-TEST"));
    const afterChecks = await db
      .select()
      .from(schema.verificationChecks)
      .where(eq(schema.verificationChecks.sourceId, "HK-CURATED-TEST"));

    expect(afterRuns.length).toBe(1);
    expect(afterChecks.length).toBe(1);
    expect(afterChecks[0]!.result).toBe("complete");

    await client.close();
  });
});
