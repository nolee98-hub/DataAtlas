import {
  selectRepresentativeCheck,
  type CheckForTrust,
} from "@/lib/trust/derive";

/** Shared representative selector for derive + VerificationPanel (F16 / F6). */
export function pickRepresentativeCheck(
  checks: CheckForTrust[],
  now: Date,
): CheckForTrust | undefined {
  return selectRepresentativeCheck(checks, now);
}
