/**
 * O1 Shape B — suspend public discovery for the Increment 4 first five.
 * Preserves evidence; detail URLs remain accessible with suspension copy.
 *
 * Usage: npx tsx --tsconfig tsconfig.json scripts/suspend-hk-first-slice.ts
 */
import { createDb } from "../src/db/client";
import { requestSuspendVerification } from "../src/lib/publication";

const SUSPEND_IDS = [
  "HK-MTR-NEXTTRAIN",
  "HK-CTB-COMPANY",
  "HK-CSD-115-01011",
  "HK-TD-TRAFFIC-CSV",
  "HK-HA-AE-ATTND",
] as const;

async function main() {
  const handle = await createDb();
  try {
    for (const sourceId of SUSPEND_IDS) {
      try {
        await requestSuspendVerification(handle.db, {
          sourceId,
          suspendedBy: "owner@local-o1-shape-b",
        });
        console.log(`Suspended ${sourceId}`);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.warn(`Skip ${sourceId}: ${message}`);
      }
    }
  } finally {
    await handle.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
