import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { eq } from "drizzle-orm";
import * as schema from "@/db/schema";
import { applySqlMigrations } from "@/db/migrate-sql";
import type { CatalogDb } from "@/lib/catalog-repository";
import {
  createVerificationRepository,
  VerificationInsertError,
} from "@/lib/verification-repository";
import { freshUntil } from "@/lib/trust/derive";

describe("verification repository (F13/F18a)", () => {
  let client: PGlite;
  let db: CatalogDb;
  let verify: ReturnType<typeof createVerificationRepository>;
  let runId: string;

  beforeAll(async () => {
    client = new PGlite();
    db = drizzle(client, { schema }) as unknown as CatalogDb;
    await applySqlMigrations(client);

    await db.insert(schema.sources).values({
      id: "HK-TEST-CURATED",
      name: "Test curated",
      providerName: "Test",
      country: "Hong Kong",
      region: "East Asia",
      category: "Mobility",
      access: "Open",
      price: "Open",
      auth: "No key",
      coverage: "HK",
      freshness: "Near real-time",
      format: "JSON",
      description: "test",
      docsUrl: "https://example.com/docs",
      endpointSample: "https://example.com/api",
      icon: "↗",
      tags: ["test"],
      recordKind: "curated",
      publisherAuthorityUrl: "https://example.com",
      licenceUrl: "https://example.com/terms",
      licenceNotes: "test notes",
      useCase: "test",
      howToStart: "GET",
      accessClarity: "open",
      docsClarity: "ok",
      evalHttpNote: "n/a",
      evalAppSuccess: "PASS",
      evalFormatCheck: "JSON",
      evalRequiredParams: "none",
      evalFreshnessEvidence: "n/a",
      evalLastChecked: "test",
      knownFailure: "n/a",
      connectionGuide: "BYOK",
      published: false,
    });

    const [run] = await db
      .insert(schema.evaluationRuns)
      .values({
        sourceId: "HK-TEST-CURATED",
        targetUrl: "https://example.com/api",
        httpMethod: "GET",
        requestParamsSanitized: {},
        evaluatedAt: new Date("2026-11-13T00:00:00.000Z"),
        httpStatus: "200",
        contentType: "application/json",
        applicationResult: "PASS",
        responseSummary: "ok",
        ruleVersion: "v1",
        overallStatus: "PASS",
        dimensions: { http: { status: "PASS" } },
        explanation: { summary: "ok" },
        recordKind: "curated",
      })
      .returning();
    runId = run!.id;

    verify = createVerificationRepository(db);
  });

  afterAll(async () => {
    await client.close();
  });

  it("does not expose a delete API for checks or runs", () => {
    expect(verify).not.toHaveProperty("delete");
    expect(verify).not.toHaveProperty("deleteForSource");
    expect(verify).not.toHaveProperty("replaceChecks");
    expect(Object.keys(verify).sort()).toEqual(
      ["insertCompleteCheck", "listForSource"].sort(),
    );
  });

  it("rejects freshUntilOverride beyond class TTL", async () => {
    const checkedAt = new Date("2026-11-13T00:00:00.000Z");
    const beyond = new Date(freshUntil(checkedAt, "realtime").getTime() + 1000);
    await expect(
      verify.insertCompleteCheck({
        sourceId: "HK-TEST-CURATED",
        evaluationRunId: runId,
        checkedAt,
        checkedBy: "tester",
        freshnessClass: "realtime",
        publisherIdentityOk: true,
        docsUrlRecorded: true,
        docsUrlSnapshot: "https://example.com/docs",
        licenceReviewed: true,
        licenceUrlSnapshot: "https://example.com/terms",
        licenceNotesSnapshot: "notes",
        freshUntilOverride: beyond,
      }),
    ).rejects.toBeInstanceOf(VerificationInsertError);
  });

  it("accepts freshUntilOverride exactly at class TTL", async () => {
    const checkedAt = new Date("2026-11-13T01:00:00.000Z");
    const atTtl = freshUntil(checkedAt, "realtime");
    const row = await verify.insertCompleteCheck({
      sourceId: "HK-TEST-CURATED",
      evaluationRunId: runId,
      checkedAt,
      checkedBy: "tester",
      freshnessClass: "realtime",
      publisherIdentityOk: true,
      docsUrlRecorded: true,
      docsUrlSnapshot: "https://example.com/docs",
      licenceReviewed: true,
      licenceUrlSnapshot: "https://example.com/terms",
      licenceNotesSnapshot: "notes",
      freshUntilOverride: atTtl,
    });
    expect(row.freshUntil?.getTime()).toBe(atTtl.getTime());
  });

  it("rejects cross-source evaluation run at application layer", async () => {
    await db.insert(schema.sources).values({
      id: "HK-TEST-OTHER",
      name: "Other curated",
      providerName: "Test",
      country: "Hong Kong",
      region: "East Asia",
      category: "Mobility",
      access: "Open",
      price: "Open",
      auth: "No key",
      coverage: "HK",
      freshness: "Near real-time",
      format: "JSON",
      description: "test",
      docsUrl: "https://example.com/docs-b",
      endpointSample: "https://example.com/api-b",
      icon: "↗",
      tags: ["test"],
      recordKind: "curated",
      publisherAuthorityUrl: "https://example.com",
      licenceUrl: "https://example.com/terms",
      licenceNotes: "notes",
      useCase: "test",
      howToStart: "GET",
      accessClarity: "open",
      docsClarity: "ok",
      evalHttpNote: "n/a",
      evalAppSuccess: "PASS",
      evalFormatCheck: "JSON",
      evalRequiredParams: "none",
      evalFreshnessEvidence: "n/a",
      evalLastChecked: "test",
      knownFailure: "n/a",
      connectionGuide: "BYOK",
      published: false,
    });

    const before = await db.select().from(schema.verificationChecks);
    const beforeCount = before.length;

    await expect(
      verify.insertCompleteCheck({
        sourceId: "HK-TEST-OTHER",
        evaluationRunId: runId,
        checkedAt: new Date("2026-11-13T02:00:00.000Z"),
        checkedBy: "tester",
        freshnessClass: "realtime",
        publisherIdentityOk: true,
        docsUrlRecorded: true,
        docsUrlSnapshot: "https://example.com/docs-b",
        licenceReviewed: true,
        licenceUrlSnapshot: "https://example.com/terms",
        licenceNotesSnapshot: "notes",
      }),
    ).rejects.toThrow(/cross-source/i);

    const after = await db.select().from(schema.verificationChecks);
    expect(after.length).toBe(beforeCount);
  });

  it("rejects cross-source pair at database composite FK layer", async () => {
    await db.insert(schema.sources).values({
      id: "HK-TEST-FK-B",
      name: "FK other",
      providerName: "Test",
      country: "Hong Kong",
      region: "East Asia",
      category: "Mobility",
      access: "Open",
      price: "Open",
      auth: "No key",
      coverage: "HK",
      freshness: "Near real-time",
      format: "JSON",
      description: "test",
      docsUrl: "https://example.com/docs-fk",
      endpointSample: "https://example.com/api-fk",
      icon: "↗",
      tags: ["test"],
      recordKind: "curated",
      publisherAuthorityUrl: "https://example.com",
      licenceUrl: "https://example.com/terms",
      licenceNotes: "notes",
      useCase: "test",
      howToStart: "GET",
      accessClarity: "open",
      docsClarity: "ok",
      evalHttpNote: "n/a",
      evalAppSuccess: "PASS",
      evalFormatCheck: "JSON",
      evalRequiredParams: "none",
      evalFreshnessEvidence: "n/a",
      evalLastChecked: "test",
      knownFailure: "n/a",
      connectionGuide: "BYOK",
      published: false,
    });

    let rejected = false;
    try {
      await db.insert(schema.verificationChecks).values({
        sourceId: "HK-TEST-FK-B",
        checkedAt: new Date("2026-11-13T03:00:00.000Z"),
        checkedBy: "tester",
        scope: "curation_v1",
        result: "complete",
        evaluationRunId: runId,
        publisherIdentityOk: true,
        docsUrlRecorded: true,
        docsUrlSnapshot: "https://example.com/docs-fk",
        licenceReviewed: true,
        licenceUrlSnapshot: "https://example.com/terms",
        licenceNotesSnapshot: "notes",
        freshnessClass: "realtime",
        freshUntil: new Date("2026-12-13T03:00:00.000Z"),
      });
    } catch {
      rejected = true;
    }
    expect(rejected).toBe(true);

    const orphan = await db
      .select()
      .from(schema.verificationChecks)
      .where(eq(schema.verificationChecks.sourceId, "HK-TEST-FK-B"));
    expect(orphan.length).toBe(0);
  });
});
