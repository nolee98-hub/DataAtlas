import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { eq } from "drizzle-orm";
import * as schema from "@/db/schema";
import { applySqlMigrations } from "@/db/migrate-sql";
import type { CatalogDb } from "@/lib/catalog-repository";
import {
  ingestSealedObservation,
  parseSealedObservation,
  PublicationError,
  requestPublish,
  requestSuspendVerification,
} from "@/lib/publication";
import type { SealedObservation } from "@/lib/attestation";

const DOCS = "https://example.com/docs";
const TERMS = "https://example.com/terms";

function sealed(overrides: Partial<SealedObservation> = {}): SealedObservation {
  const observedAt = "2026-11-13T10:00:00.000Z";
  return {
    observationId: "obs-hk-test-001",
    observationActor: "operator@local",
    capturedAt: observedAt,
    sourceId: "HK-PUB-TEST",
    targetUrl: "https://example.com/api",
    httpMethod: "GET",
    requestParams: {},
    observedAt,
    httpStatus: 200,
    contentType: "application/json",
    bodyKind: "json",
    applicationOk: true,
    applicationNote: "payload ok",
    expectedFormat: "json",
    authRequired: false,
    authSatisfied: true,
    authNote: "No key",
    requiredParamsPresent: true,
    requiredParamsNote: "none",
    coverageComplete: null,
    coverageNote: null,
    freshnessTimestamp: observedAt,
    freshnessMaxAgeHours: 24,
    ...overrides,
  };
}

async function seedSource(db: CatalogDb, id = "HK-PUB-TEST") {
  await db.insert(schema.sources).values({
    id,
    name: "Publish test",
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
    docsUrl: DOCS,
    endpointSample: "https://example.com/api",
    icon: "↗",
    tags: ["test"],
    recordKind: "curated",
    publisherAuthorityUrl: "https://example.com",
    licenceUrl: TERMS,
    licenceNotes: "reviewed",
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
}

describe("publication gate (F13 / O2 A)", () => {
  let client: PGlite;
  let db: CatalogDb;

  beforeEach(async () => {
    client = new PGlite();
    db = drizzle(client, { schema }) as unknown as CatalogDb;
    await applySqlMigrations(client);
    await seedSource(db);
  });

  afterAll(async () => {
    await client?.close();
  });

  it("rejects sealed observation when capturedAt !== observedAt", () => {
    expect(() =>
      parseSealedObservation({
        ...sealed(),
        capturedAt: "2026-11-13T11:00:00.000Z",
      }),
    ).toThrow(/capturedAt/);
  });

  it("rejects publish when trust is not VERIFIED", async () => {
    await expect(
      requestPublish(db, {
        sourceId: "HK-PUB-TEST",
        publishedBy: "owner@local",
      }),
    ).rejects.toBeInstanceOf(PublicationError);
  });

  it("rejects publish when VERIFIED path lacks structured attestation", async () => {
    const { createEvaluationRepository } = await import(
      "@/lib/evaluation-repository"
    );
    const { createVerificationRepository } = await import(
      "@/lib/verification-repository"
    );
    const evalRepo = createEvaluationRepository(db);
    const verify = createVerificationRepository(db);
    const obs = sealed({ observationId: "obs-no-attest" });
    // Direct evaluate insert without attestation table row
    await evalRepo.insertFromObservation(obs, "curated");
    const runs = await db
      .select()
      .from(schema.evaluationRuns)
      .where(eq(schema.evaluationRuns.sourceId, "HK-PUB-TEST"));
    await verify.insertCompleteCheck({
      sourceId: "HK-PUB-TEST",
      evaluationRunId: runs[0]!.id,
      checkedAt: new Date(obs.observedAt),
      checkedBy: "tester",
      freshnessClass: "realtime",
      publisherIdentityOk: true,
      docsUrlRecorded: true,
      docsUrlSnapshot: DOCS,
      licenceReviewed: true,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
    });

    await expect(
      requestPublish(db, {
        sourceId: "HK-PUB-TEST",
        publishedBy: "owner@local",
      }),
    ).rejects.toThrow(/attestation/i);
  });

  it("ingests sealed observation append-only and publishes only with attestation", async () => {
    const first = sealed({ observationId: "obs-1" });
    await ingestSealedObservation(db, {
      sealed: first,
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });

    const checksAfterFirst = await db
      .select()
      .from(schema.verificationChecks)
      .where(eq(schema.verificationChecks.sourceId, "HK-PUB-TEST"));
    expect(checksAfterFirst.length).toBe(1);

    const second = sealed({
      observationId: "obs-2",
      observedAt: "2026-11-13T12:00:00.000Z",
      capturedAt: "2026-11-13T12:00:00.000Z",
      freshnessTimestamp: "2026-11-13T12:00:00.000Z",
    });
    await ingestSealedObservation(db, {
      sealed: second,
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });

    const checksAfterSecond = await db
      .select()
      .from(schema.verificationChecks)
      .where(eq(schema.verificationChecks.sourceId, "HK-PUB-TEST"));
    expect(checksAfterSecond.length).toBe(2);

    const published = await requestPublish(db, {
      sourceId: "HK-PUB-TEST",
      publishedBy: "owner@local",
    });
    expect(published.trustStatus).toBe("VERIFIED");

    const [row] = await db
      .select()
      .from(schema.sources)
      .where(eq(schema.sources.id, "HK-PUB-TEST"));
    expect(row?.published).toBe(true);
  });

  it("suspends verification without deleting evidence (O1 Shape B)", async () => {
    await ingestSealedObservation(db, {
      sealed: sealed({ observationId: "obs-suspend" }),
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });
    await requestPublish(db, {
      sourceId: "HK-PUB-TEST",
      publishedBy: "owner@local",
    });

    await requestSuspendVerification(db, {
      sourceId: "HK-PUB-TEST",
      suspendedBy: "owner@local",
    });

    const [row] = await db
      .select()
      .from(schema.sources)
      .where(eq(schema.sources.id, "HK-PUB-TEST"));
    expect(row?.published).toBe(false);
    expect(row?.verificationSuspendedAt).toBeTruthy();

    const checks = await db
      .select()
      .from(schema.verificationChecks)
      .where(eq(schema.verificationChecks.sourceId, "HK-PUB-TEST"));
    expect(checks.length).toBeGreaterThanOrEqual(1);
  });

  it("restores a suspended source via publish after a fresh sealed observation", async () => {
    await ingestSealedObservation(db, {
      sealed: sealed({ observationId: "obs-before-suspend" }),
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });
    await requestPublish(db, {
      sourceId: "HK-PUB-TEST",
      publishedBy: "owner@local",
    });
    await requestSuspendVerification(db, {
      sourceId: "HK-PUB-TEST",
      suspendedBy: "owner@local",
    });

    await ingestSealedObservation(db, {
      sealed: sealed({
        observationId: "obs-restore",
        observedAt: "2026-11-13T14:00:00.000Z",
        capturedAt: "2026-11-13T14:00:00.000Z",
        freshnessTimestamp: "2026-11-13T14:00:00.000Z",
      }),
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });

    const restored = await requestPublish(db, {
      sourceId: "HK-PUB-TEST",
      publishedBy: "owner@local",
    });
    expect(restored.trustStatus).toBe("VERIFIED");
    expect(restored.clearedSuspension).toBe(true);

    const [row] = await db
      .select()
      .from(schema.sources)
      .where(eq(schema.sources.id, "HK-PUB-TEST"));
    expect(row?.published).toBe(true);
    expect(row?.verificationSuspendedAt).toBeNull();
  });

  it("treats already-attested as success only when a complete check exists", async () => {
    const obs = sealed({ observationId: "obs-idempotent" });
    await ingestSealedObservation(db, {
      sealed: obs,
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });

    const again = await ingestSealedObservation(db, {
      sealed: obs,
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });
    expect(again.idempotent).toBe(true);

    const checks = await db
      .select()
      .from(schema.verificationChecks)
      .where(eq(schema.verificationChecks.sourceId, "HK-PUB-TEST"));
    expect(checks.length).toBe(1);
  });

  it("publishes when stored digest matches persisted payload", async () => {
    await ingestSealedObservation(db, {
      sealed: sealed({ observationId: "obs-digest-ok" }),
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });
    const published = await requestPublish(db, {
      sourceId: "HK-PUB-TEST",
      publishedBy: "owner@local",
    });
    expect(published.trustStatus).toBe("VERIFIED");
  });

  it("publishes after jsonb round-trip when requestParams has multiple keys", async () => {
    await ingestSealedObservation(db, {
      sealed: sealed({
        observationId: "obs-digest-multikey",
        requestParams: {
          zed: "1",
          alpha: "2",
          mid: { z: 1, a: 2 },
        },
      }),
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });
    const published = await requestPublish(db, {
      sourceId: "HK-PUB-TEST",
      publishedBy: "owner@local",
    });
    expect(published.trustStatus).toBe("VERIFIED");
  });

  it("rejects publish when payload is modified but digest is unchanged", async () => {
    await ingestSealedObservation(db, {
      sealed: sealed({ observationId: "obs-digest-tamper" }),
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });
    const [att] = await db.select().from(schema.observationAttestations);
    const payload = {
      ...(att!.observationPayload as Record<string, unknown>),
      applicationNote: "tampered after ingest",
    };
    await db
      .update(schema.observationAttestations)
      .set({ observationPayload: payload })
      .where(eq(schema.observationAttestations.id, att!.id));

    await expect(
      requestPublish(db, {
        sourceId: "HK-PUB-TEST",
        publishedBy: "owner@local",
      }),
    ).rejects.toThrow(/digest/i);

    const [row] = await db
      .select()
      .from(schema.sources)
      .where(eq(schema.sources.id, "HK-PUB-TEST"));
    expect(row?.published).toBe(false);
    const checks = await db.select().from(schema.verificationChecks);
    expect(checks.length).toBeGreaterThanOrEqual(1);
  });

  it("rejects publish when content_digest is missing", async () => {
    await ingestSealedObservation(db, {
      sealed: sealed({ observationId: "obs-digest-missing" }),
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });
    const [att] = await db.select().from(schema.observationAttestations);
    await db
      .update(schema.observationAttestations)
      .set({ contentDigest: "" })
      .where(eq(schema.observationAttestations.id, att!.id));

    await expect(
      requestPublish(db, {
        sourceId: "HK-PUB-TEST",
        publishedBy: "owner@local",
      }),
    ).rejects.toThrow(/digest/i);

    const [row] = await db
      .select()
      .from(schema.sources)
      .where(eq(schema.sources.id, "HK-PUB-TEST"));
    expect(row?.published).toBe(false);
  });

  it("rejects publish when attestation payload is malformed", async () => {
    await ingestSealedObservation(db, {
      sealed: sealed({ observationId: "obs-digest-bad-payload" }),
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });
    const [att] = await db.select().from(schema.observationAttestations);
    await db
      .update(schema.observationAttestations)
      .set({ observationPayload: { not: "a sealed observation" } })
      .where(eq(schema.observationAttestations.id, att!.id));

    await expect(
      requestPublish(db, {
        sourceId: "HK-PUB-TEST",
        publishedBy: "owner@local",
      }),
    ).rejects.toThrow(/payload|digest|sealed|observation/i);

    const [row] = await db
      .select()
      .from(schema.sources)
      .where(eq(schema.sources.id, "HK-PUB-TEST"));
    expect(row?.published).toBe(false);
  });

  it("rejects nested api_key before any persistence", async () => {
    const secret = "NESTED_API_KEY_SECRET_VALUE";
    await expect(
      ingestSealedObservation(db, {
        sealed: sealed({
          observationId: "obs-secret-nested",
          requestParams: { outer: { api_key: secret } },
        }),
        checkedBy: "tester",
        freshnessClass: "realtime",
        docsUrlSnapshot: DOCS,
        licenceUrlSnapshot: TERMS,
        licenceNotesSnapshot: "reviewed",
        attestedBy: "attestor@local",
      }),
    ).rejects.toThrow(/sensitive credential/i);

    expect(await db.select().from(schema.evaluationRuns)).toHaveLength(0);
    expect(await db.select().from(schema.observationAttestations)).toHaveLength(
      0,
    );
    expect(await db.select().from(schema.verificationChecks)).toHaveLength(0);
  });

  it("rejects targetUrl ?auth= before any persistence", async () => {
    const secret = "auth-query-secret-value";
    let thrown: unknown;
    try {
      await ingestSealedObservation(db, {
        sealed: sealed({
          observationId: "obs-secret-auth-query",
          targetUrl: `https://example.com/api?auth=${secret}`,
        }),
        checkedBy: "tester",
        freshnessClass: "realtime",
        docsUrlSnapshot: DOCS,
        licenceUrlSnapshot: TERMS,
        licenceNotesSnapshot: "reviewed",
        attestedBy: "attestor@local",
      });
    } catch (err) {
      thrown = err;
    }
    expect(thrown).toBeInstanceOf(PublicationError);
    expect(String(thrown)).toMatch(/sensitive credential/i);
    expect(String(thrown)).not.toContain(secret);
    expect(await db.select().from(schema.evaluationRuns)).toHaveLength(0);
    expect(await db.select().from(schema.observationAttestations)).toHaveLength(
      0,
    );
    expect(await db.select().from(schema.verificationChecks)).toHaveLength(0);
  });

  it("rejects near-miss credential names before persistence", async () => {
    const secret = "SUBSCRIPTION_KEY_SECRET_VALUE";
    await expect(
      ingestSealedObservation(db, {
        sealed: sealed({
          observationId: "obs-secret-near-miss",
          requestParams: { subscription_key: secret },
        }),
        checkedBy: "tester",
        freshnessClass: "realtime",
        docsUrlSnapshot: DOCS,
        licenceUrlSnapshot: TERMS,
        licenceNotesSnapshot: "reviewed",
        attestedBy: "attestor@local",
      }),
    ).rejects.toThrow(/sensitive credential/i);
    expect(await db.select().from(schema.evaluationRuns)).toHaveLength(0);
    expect(await db.select().from(schema.observationAttestations)).toHaveLength(
      0,
    );
  });

  it("rejects Authorization Bearer, X-API-Key, URL userinfo, query secrets, notes, and array nesting with zero rows", async () => {
    const cases: Array<{ id: string; sealed: SealedObservation; needle: string }> =
      [
        {
          id: "obs-secret-auth",
          sealed: sealed({
            observationId: "obs-secret-auth",
            requestParams: {
              headers: { Authorization: "Bearer AUTH_BEARER_SECRET" },
            },
          }),
          needle: "AUTH_BEARER_SECRET",
        },
        {
          id: "obs-secret-xapi",
          sealed: sealed({
            observationId: "obs-secret-xapi",
            requestParams: { "X-API-Key": "XAPI_SECRET_VALUE" },
          }),
          needle: "XAPI_SECRET_VALUE",
        },
        {
          id: "obs-secret-userinfo",
          sealed: sealed({
            observationId: "obs-secret-userinfo",
            targetUrl: "https://user:USERINFO_SECRET@example.com/api",
          }),
          needle: "USERINFO_SECRET",
        },
        {
          id: "obs-secret-query",
          sealed: sealed({
            observationId: "obs-secret-query",
            targetUrl: "https://example.com/api?api_key=QUERY_SECRET_VALUE",
          }),
          needle: "QUERY_SECRET_VALUE",
        },
        {
          id: "obs-secret-note",
          sealed: sealed({
            observationId: "obs-secret-note",
            applicationNote: "ran with api_key=NOTE_SECRET_VALUE",
          }),
          needle: "NOTE_SECRET_VALUE",
        },
        {
          id: "obs-secret-array",
          sealed: sealed({
            observationId: "obs-secret-array",
            requestParams: {
              batch: [{ route: "1" }, { api_key: "ARRAY_SECRET_VALUE" }],
            },
          }),
          needle: "ARRAY_SECRET_VALUE",
        },
      ];

    for (const c of cases) {
      let thrown: unknown;
      try {
        await ingestSealedObservation(db, {
          sealed: c.sealed,
          checkedBy: "tester",
          freshnessClass: "realtime",
          docsUrlSnapshot: DOCS,
          licenceUrlSnapshot: TERMS,
          licenceNotesSnapshot: "reviewed",
          attestedBy: "attestor@local",
        });
      } catch (err) {
        thrown = err;
      }
      expect(thrown).toBeInstanceOf(PublicationError);
      expect(String(thrown)).not.toContain(c.needle);
    }

    expect(await db.select().from(schema.evaluationRuns)).toHaveLength(0);
    expect(await db.select().from(schema.observationAttestations)).toHaveLength(
      0,
    );
    expect(await db.select().from(schema.verificationChecks)).toHaveLength(0);
  });

  it("still ingests clean open-GET params and preserves digest publish path", async () => {
    const obs = sealed({
      observationId: "obs-clean-open-get",
      targetUrl:
        "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&sta=HOK",
      requestParams: { line: "AEL", sta: "HOK" },
      authNote: "No key required",
    });
    const ingested = await ingestSealedObservation(db, {
      sealed: obs,
      checkedBy: "tester",
      freshnessClass: "realtime",
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    });
    expect(ingested.digest).toMatch(/^[a-f0-9]{64}$/);
    const published = await requestPublish(db, {
      sourceId: "HK-PUB-TEST",
      publishedBy: "owner@local",
    });
    expect(published.trustStatus).toBe("VERIFIED");
  });

  it("handles concurrent ingest of the same observationId without duplicates", async () => {
    const obs = sealed({ observationId: "obs-concurrent" });
    const input = {
      sealed: obs,
      checkedBy: "tester",
      freshnessClass: "realtime" as const,
      docsUrlSnapshot: DOCS,
      licenceUrlSnapshot: TERMS,
      licenceNotesSnapshot: "reviewed",
      attestedBy: "attestor@local",
    };
    const results = await Promise.all([
      ingestSealedObservation(db, input),
      ingestSealedObservation(db, input),
    ]);
    expect(results).toHaveLength(2);
    expect(results.every((r) => r.evaluationRunId && r.checkId)).toBe(true);
    const attestationCount = await db.select().from(schema.observationAttestations);
    expect(attestationCount.length).toBe(1);
    const checks = await db
      .select()
      .from(schema.verificationChecks)
      .where(eq(schema.verificationChecks.sourceId, "HK-PUB-TEST"));
    expect(checks.length).toBe(1);
  });
});
