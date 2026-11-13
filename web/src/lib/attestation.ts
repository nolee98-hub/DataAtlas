import { createHash } from "node:crypto";
import { z } from "zod";
import { EvaluationObservationSchema } from "@/lib/evaluation/contract";

/**
 * Sealed observation = operator-captured observation plus attestation identity.
 * capturedAt must equal observedAt (no publisher clock rewrite).
 * Distinct from administrative attestedAt / attestedBy recorded at ingest.
 */
export const SealedObservationSchema = EvaluationObservationSchema.extend({
  observationId: z.string().min(1),
  observationActor: z.string().min(1),
  capturedAt: z.string().datetime(),
}).superRefine((value, ctx) => {
  if (value.capturedAt !== value.observedAt) {
    ctx.addIssue({
      code: "custom",
      message: "capturedAt must equal observedAt (no clock rewrite)",
      path: ["capturedAt"],
    });
  }
});

export type SealedObservation = z.infer<typeof SealedObservationSchema>;

export function parseSealedObservation(input: unknown): SealedObservation {
  return SealedObservationSchema.parse(input);
}

/**
 * Recursively sort object keys so digests survive jsonb key reordering
 * (Postgres/PGlite may reorder nested object keys on read).
 */
export function canonicalizeJsonValue(value: unknown): unknown {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(canonicalizeJsonValue);
  }
  const sorted: Record<string, unknown> = {};
  for (const key of Object.keys(value as Record<string, unknown>).sort()) {
    sorted[key] = canonicalizeJsonValue(
      (value as Record<string, unknown>)[key],
    );
  }
  return sorted;
}

/** Canonical digest for integrity checks (detect later payload modification). */
export function observationContentDigest(
  sealed: SealedObservation,
): string {
  const canonical = JSON.stringify({
    observationId: sealed.observationId,
    observationActor: sealed.observationActor,
    capturedAt: sealed.capturedAt,
    sourceId: sealed.sourceId,
    targetUrl: sealed.targetUrl,
    httpMethod: sealed.httpMethod,
    requestParams: canonicalizeJsonValue(sealed.requestParams),
    observedAt: sealed.observedAt,
    httpStatus: sealed.httpStatus,
    contentType: sealed.contentType,
    bodyKind: sealed.bodyKind,
    applicationOk: sealed.applicationOk,
    applicationNote: sealed.applicationNote,
    expectedFormat: sealed.expectedFormat,
    authRequired: sealed.authRequired,
    authSatisfied: sealed.authSatisfied,
    authNote: sealed.authNote,
    requiredParamsPresent: sealed.requiredParamsPresent,
    requiredParamsNote: sealed.requiredParamsNote,
    coverageComplete: sealed.coverageComplete ?? null,
    coverageNote: sealed.coverageNote,
    freshnessTimestamp: sealed.freshnessTimestamp,
    freshnessMaxAgeHours: sealed.freshnessMaxAgeHours,
  });
  return createHash("sha256").update(canonical).digest("hex");
}

/**
 * Recompute digest from persisted attestation payload using the same
 * canonicalization as ingest. Throws if payload is not a sealed observation.
 */
export function digestFromPersistedPayload(payload: unknown): string {
  const sealed = parseSealedObservation(payload);
  return observationContentDigest(sealed);
}
