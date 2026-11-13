import type { TrustStatus } from "@/lib/trust/derive";

/** D-011: Verified badge only when derived trust is VERIFIED. */
export function trustAllowsVerifiedBadge(trust: TrustStatus): boolean {
  return trust === "VERIFIED";
}
