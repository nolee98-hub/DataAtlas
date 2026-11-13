import { createDb } from "../src/db/client";
import * as schema from "../src/db/schema";

async function main() {
  const h = await createDb();
  try {
    const all = await h.db.select().from(schema.sources);
    for (const r of all) {
      console.log(`${r.id}\t${r.recordKind}\tpublished=${r.published}`);
    }
    const checks = await h.db.select().from(schema.verificationChecks);
    console.log(`verification_checks=${checks.length}`);
  } finally {
    await h.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
