import { and, eq } from "drizzle-orm";
import * as schema from "@/db/schema";
import type { CatalogDb } from "@/lib/catalog-repository";
import {
  digestFromPersistedPayload,
  observationContentDigest,
  parseSealedObservation,
  type SealedObservation,
} from "@/lib/attestation";
import { createEvaluationRepository } from "@/lib/evaluation-repository";
import {
  assertSealedObservationHasNoSecrets,
  SealedSecretError,
} from "@/lib/sealed-secrets";
import { createVerificationRepository } from "@/lib/verification-repository";
import {
  deriveTrustStatus,
  selectRepresentativeCheck,
  type CheckForTrust,
  type EvalRunForTrust,
  type FreshnessClass,
  type TrustStatus,
} from "@/lib/trust/derive";

export class PublicationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PublicationError";
  }
}

export { parseSealedObservation };

export type IngestSealedInput = {
  sealed: SealedObservation;
  checkedBy: string;
  freshnessClass: FreshnessClass;
  docsUrlSnapshot: string;
  licenceUrlSnapshot: string;
  licenceNotesSnapshot: string;
  attestedBy: string;
  evidenceNotes?: string;
};

export type IngestSealedResult = {
  evaluationRunId: string;
  checkId: string;
  digest: string;
  idempotent?: boolean;
};

async function loadTrustInputs(db: CatalogDb, sourceId: string) {
  const [source] = await db
    .select()
    .from(schema.sources)
    .where(eq(schema.sources.id, sourceId))
    .limit(1);
  if (!source) throw new PublicationError(`source not found: ${sourceId}`);

  const runs = await db
    .select()
    .from(schema.evaluationRuns)
    .where(eq(schema.evaluationRuns.sourceId, sourceId));
  const checks = await db
    .select()
    .from(schema.verificationChecks)
    .where(eq(schema.verificationChecks.sourceId, sourceId));

  const runInputs: EvalRunForTrust[] = runs.map((r) => ({
    id: r.id,
    sourceId: r.sourceId,
    recordKind: r.recordKind,
    responseSummary: r.responseSummary,
    ruleVersion: r.ruleVersion,
    dimensions: r.dimensions,
    explanation: r.explanation,
    evaluatedAt: r.evaluatedAt,
    overallStatus: r.overallStatus,
  }));
  const checkInputs: CheckForTrust[] = checks.map((c) => ({
    id: c.id,
    sourceId: c.sourceId,
    result: c.result,
    evaluationRunId: c.evaluationRunId,
    freshUntil: c.freshUntil,
    freshnessClass: c.freshnessClass,
    checkedAt: c.checkedAt,
    createdAt: c.createdAt ?? c.checkedAt,
    docsUrlSnapshot: c.docsUrlSnapshot,
    licenceUrlSnapshot: c.licenceUrlSnapshot,
  }));

  return { source, runs, checks, runInputs, checkInputs };
}

function isUniqueObservationConflict(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as {
    code?: string;
    cause?: { code?: string; constraint?: string };
    message?: string;
  };
  const code = e.code ?? e.cause?.code;
  if (code === "23505") return true;
  const message = String(e.message ?? err);
  return /observation_attestations_observation_id_uidx|duplicate key.*observation_id/i.test(
    message,
  );
}

/**
 * Verify persisted attestation payload still matches stored content_digest.
 * Does not rewrite digests. Detects payload-only tampering, not privileged
 * actors who can change both payload and digest.
 */
export function assertAttestationDigestIntegrity(attestation: {
  contentDigest: string | null | undefined;
  observationPayload: unknown;
}): void {
  const stored = attestation.contentDigest?.trim() ?? "";
  if (!stored) {
    throw new PublicationError(
      "publish requires content_digest on observation attestation",
    );
  }
  let recomputed: string;
  try {
    recomputed = digestFromPersistedPayload(attestation.observationPayload);
  } catch {
    throw new PublicationError(
      "publish rejected: attestation observation payload is invalid or cannot be canonicalized",
    );
  }
  if (recomputed !== stored) {
    throw new PublicationError(
      "publish rejected: observation content_digest does not match persisted payload",
    );
  }
}

async function resolveExistingIngest(
  db: CatalogDb,
  sealed: SealedObservation,
): Promise<IngestSealedResult | null> {
  const existing = await db
    .select()
    .from(schema.observationAttestations)
    .where(
      eq(schema.observationAttestations.observationId, sealed.observationId),
    )
    .limit(1);
  if (existing.length === 0) return null;

  const att = existing[0]!;
  const checks = await db
    .select()
    .from(schema.verificationChecks)
    .where(
      and(
        eq(schema.verificationChecks.evaluationRunId, att.evaluationRunId),
        eq(schema.verificationChecks.sourceId, sealed.sourceId),
        eq(schema.verificationChecks.result, "complete"),
      ),
    )
    .limit(1);
  if (checks.length > 0) {
    return {
      evaluationRunId: att.evaluationRunId,
      checkId: checks[0]!.id,
      digest: att.contentDigest,
      idempotent: true,
    };
  }
  throw new PublicationError(
    `observation_id ${sealed.observationId} attested without complete check — incomplete ingest; do not treat as success`,
  );
}

async function ingestOnHandle(
  db: CatalogDb,
  input: IngestSealedInput,
  sealed: SealedObservation,
): Promise<IngestSealedResult> {
  const evalRepo = createEvaluationRepository(db);
  const stored = await evalRepo.insertFromObservation(sealed, "curated");
  if (!stored.id) {
    throw new PublicationError("evaluation run insert did not return id");
  }

  const digest = observationContentDigest(sealed);
  const { observationId, observationActor, capturedAt, ...payload } = sealed;

  await db.insert(schema.observationAttestations).values({
    observationId,
    sourceId: sealed.sourceId,
    observedAt: new Date(sealed.observedAt),
    observationActor,
    evaluationRunId: stored.id,
    observationPayload: {
      ...payload,
      capturedAt,
      observationId,
      observationActor,
    },
    docsUrlSnapshot: input.docsUrlSnapshot,
    licenceUrlSnapshot: input.licenceUrlSnapshot,
    contentDigest: digest,
    attestedBy: input.attestedBy,
  });

  const verify = createVerificationRepository(db);
  const check = await verify.insertCompleteCheck({
    sourceId: sealed.sourceId,
    evaluationRunId: stored.id,
    checkedAt: new Date(sealed.observedAt),
    checkedBy: input.checkedBy,
    freshnessClass: input.freshnessClass,
    publisherIdentityOk: true,
    docsUrlRecorded: true,
    docsUrlSnapshot: input.docsUrlSnapshot,
    licenceReviewed: true,
    licenceUrlSnapshot: input.licenceUrlSnapshot,
    licenceNotesSnapshot: input.licenceNotesSnapshot,
    evidenceNotes: input.evidenceNotes,
  });

  return { evaluationRunId: stored.id, checkId: check.id, digest };
}

/**
 * Append-only ingest: evaluation run + structured attestation + complete check.
 * Prefers a single transaction. Never deletes prior evidence. Does not publish.
 */
export async function ingestSealedObservation(
  db: CatalogDb,
  input: IngestSealedInput,
): Promise<IngestSealedResult> {
  // Credential gate before schema parse (avoids Zod echoing secret values)
  // and before any digest or database write.
  try {
    assertSealedObservationHasNoSecrets(input.sealed);
  } catch (err) {
    if (err instanceof SealedSecretError) {
      throw new PublicationError(err.message);
    }
    throw err;
  }

  let sealed: SealedObservation;
  try {
    sealed = parseSealedObservation(input.sealed);
  } catch {
    throw new PublicationError("sealed observation failed schema validation");
  }

  try {
    assertSealedObservationHasNoSecrets(sealed);
  } catch (err) {
    if (err instanceof SealedSecretError) {
      throw new PublicationError(err.message);
    }
    throw err;
  }

  const [source] = await db
    .select()
    .from(schema.sources)
    .where(eq(schema.sources.id, sealed.sourceId))
    .limit(1);
  if (!source) throw new PublicationError("source not found");
  if (source.recordKind === "sample") {
    throw new PublicationError(
      "sample sources cannot ingest sealed observations",
    );
  }

  const already = await resolveExistingIngest(db, sealed);
  if (already) return already;

  const runIngest = (handle: CatalogDb) => ingestOnHandle(handle, input, sealed);

  try {
    if (typeof db.transaction === "function") {
      return await db.transaction(async (tx) => runIngest(tx as CatalogDb));
    }
    return await runIngest(db);
  } catch (err) {
    if (!isUniqueObservationConflict(err)) throw err;
    // Concurrent loser: unique boundary held; converge to idempotent success
    // only when a complete check already exists for that observation.
    const resolved = await resolveExistingIngest(db, sealed);
    if (resolved) return resolved;
    throw new PublicationError(
      `observation_id ${sealed.observationId} concurrent ingest conflict left incomplete evidence`,
    );
  }
}

/**
 * Explicit publish / restore gate.
 * Requires deriveTrustStatus === VERIFIED and structured attestation for the
 * representative complete check. Clears O1 suspension on success (source-specific restore).
 */
export async function requestPublish(
  db: CatalogDb,
  input: { sourceId: string; publishedBy: string; now?: Date },
): Promise<{ trustStatus: TrustStatus; clearedSuspension: boolean }> {
  const now = input.now ?? new Date();
  const { source, runInputs, checkInputs } = await loadTrustInputs(
    db,
    input.sourceId,
  );

  if (source.recordKind === "sample") {
    throw new PublicationError("sample sources cannot be published as curated");
  }

  const wasSuspended = Boolean(source.verificationSuspendedAt);

  const trustStatus = deriveTrustStatus({
    source: {
      id: source.id,
      recordKind: source.recordKind,
      docsUrl: source.docsUrl,
      licenceUrl: source.licenceUrl,
    },
    checks: checkInputs,
    runs: runInputs,
    now,
  });

  if (trustStatus !== "VERIFIED") {
    throw new PublicationError(
      `publish requires VERIFIED trust, got ${trustStatus}`,
    );
  }

  const representative = selectRepresentativeCheck(checkInputs, now);
  if (!representative?.evaluationRunId) {
    throw new PublicationError("no representative complete check for publish");
  }

  const [attestation] = await db
    .select()
    .from(schema.observationAttestations)
    .where(
      and(
        eq(
          schema.observationAttestations.evaluationRunId,
          representative.evaluationRunId,
        ),
        eq(schema.observationAttestations.sourceId, input.sourceId),
      ),
    )
    .limit(1);

  if (!attestation) {
    throw new PublicationError(
      "publish requires structured observation attestation for the representative evaluation run",
    );
  }

  const publishUpdate = async (handle: CatalogDb) => {
    const [locked] = await handle
      .select()
      .from(schema.observationAttestations)
      .where(eq(schema.observationAttestations.id, attestation.id))
      .limit(1);
    if (!locked) {
      throw new PublicationError(
        "publish requires structured observation attestation for the representative evaluation run",
      );
    }
    assertAttestationDigestIntegrity(locked);

    await handle
      .update(schema.sources)
      .set({
        published: true,
        verificationSuspendedAt: null,
        updatedAt: new Date(),
      })
      .where(eq(schema.sources.id, input.sourceId));
  };

  if (typeof db.transaction === "function") {
    await db.transaction(async (tx) => {
      await publishUpdate(tx as CatalogDb);
    });
  } else {
    await publishUpdate(db);
  }

  return { trustStatus, clearedSuspension: wasSuspended };
}

/**
 * O1 Shape B: hide from discovery (published=false) while preserving evidence.
 * Detail access is handled separately by catalog-service.
 */
export async function requestSuspendVerification(
  db: CatalogDb,
  input: { sourceId: string; suspendedBy: string; now?: Date },
) {
  const [source] = await db
    .select()
    .from(schema.sources)
    .where(eq(schema.sources.id, input.sourceId))
    .limit(1);
  if (!source) throw new PublicationError("source not found");
  if (source.recordKind === "sample") {
    throw new PublicationError("cannot suspend sample sources");
  }

  await db
    .update(schema.sources)
    .set({
      published: false,
      verificationSuspendedAt: input.now ?? new Date(),
      updatedAt: new Date(),
    })
    .where(eq(schema.sources.id, input.sourceId));

  return { suspended: true as const, suspendedBy: input.suspendedBy };
}
