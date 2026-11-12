import type { SourceRecord } from "@/lib/types";

/**
 * D-011: never show "verified" without evidence.
 * Phase 1 sample seeds have no verification_checks rows.
 * When checks exist later, pass hasPassingCheck=true from the DB layer.
 */
export function canDisplayAsVerified(
  source: SourceRecord,
  hasPassingCheck = false,
): boolean {
  return source.recordKind === "verified" && hasPassingCheck;
}
