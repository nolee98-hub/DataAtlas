/**
 * Prove composite FK on PGlite; on Postgres when DATABASE_URL is set.
 * Exit 1 on failure. Do not weaken integrity.
 */
import { PGlite } from "@electric-sql/pglite";

async function probePglite() {
  const db = new PGlite();
  await db.exec(`
    CREATE TABLE evaluation_runs (
      id uuid PRIMARY KEY,
      source_id text NOT NULL
    );
    CREATE UNIQUE INDEX evaluation_runs_id_source_id_uidx ON evaluation_runs (id, source_id);
    CREATE TABLE sources (id text PRIMARY KEY);
    CREATE TABLE verification_checks (
      id uuid PRIMARY KEY,
      source_id text NOT NULL REFERENCES sources(id),
      evaluation_run_id uuid
    );
    ALTER TABLE verification_checks
      ADD CONSTRAINT verification_checks_run_source_fk
      FOREIGN KEY (evaluation_run_id, source_id)
      REFERENCES evaluation_runs (id, source_id);
  `);
  await db.exec(`INSERT INTO sources(id) VALUES ('A'),('B');`);
  await db.exec(
    `INSERT INTO evaluation_runs(id, source_id) VALUES ('11111111-1111-1111-1111-111111111111','A');`,
  );
  let crossRejected = false;
  try {
    await db.exec(`
      INSERT INTO verification_checks(id, source_id, evaluation_run_id)
      VALUES ('22222222-2222-2222-2222-222222222222','B','11111111-1111-1111-1111-111111111111');
    `);
  } catch {
    crossRejected = true;
  }
  if (!crossRejected) throw new Error("PGlite did not reject cross-source FK");
  await db.exec(`
    INSERT INTO verification_checks(id, source_id, evaluation_run_id)
    VALUES ('33333333-3333-3333-3333-333333333333','A','11111111-1111-1111-1111-111111111111');
  `);
  await db.close();
  console.log("PGlite composite FK: OK");
}

async function probePostgres() {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    console.log(
      "Postgres composite FK: SKIPPED (no DATABASE_URL). Re-run with DATABASE_URL to satisfy dual-engine acceptance.",
    );
    return false;
  }
  const postgres = (await import("postgres")).default;
  const sql = postgres(url, { max: 1 });
  try {
    await sql`DROP TABLE IF EXISTS verification_checks_fk_probe CASCADE`;
    await sql`DROP TABLE IF EXISTS evaluation_runs_fk_probe CASCADE`;
    await sql`DROP TABLE IF EXISTS sources_fk_probe CASCADE`;
    await sql`
      CREATE TABLE evaluation_runs_fk_probe (
        id uuid PRIMARY KEY,
        source_id text NOT NULL
      )`;
    await sql`CREATE UNIQUE INDEX ON evaluation_runs_fk_probe (id, source_id)`;
    await sql`CREATE TABLE sources_fk_probe (id text PRIMARY KEY)`;
    await sql`
      CREATE TABLE verification_checks_fk_probe (
        id uuid PRIMARY KEY,
        source_id text NOT NULL REFERENCES sources_fk_probe(id),
        evaluation_run_id uuid,
        FOREIGN KEY (evaluation_run_id, source_id)
          REFERENCES evaluation_runs_fk_probe (id, source_id)
      )`;
    await sql`INSERT INTO sources_fk_probe(id) VALUES ('A'),('B')`;
    await sql`INSERT INTO evaluation_runs_fk_probe(id, source_id)
      VALUES ('11111111-1111-1111-1111-111111111111','A')`;
    let crossRejected = false;
    try {
      await sql`INSERT INTO verification_checks_fk_probe(id, source_id, evaluation_run_id)
        VALUES ('22222222-2222-2222-2222-222222222222','B','11111111-1111-1111-1111-111111111111')`;
    } catch {
      crossRejected = true;
    }
    if (!crossRejected) throw new Error("Postgres did not reject cross-source FK");
    await sql`INSERT INTO verification_checks_fk_probe(id, source_id, evaluation_run_id)
      VALUES ('33333333-3333-3333-3333-333333333333','A','11111111-1111-1111-1111-111111111111')`;
    console.log("Postgres composite FK: OK");
    return true;
  } finally {
    await sql`DROP TABLE IF EXISTS verification_checks_fk_probe CASCADE`;
    await sql`DROP TABLE IF EXISTS evaluation_runs_fk_probe CASCADE`;
    await sql`DROP TABLE IF EXISTS sources_fk_probe CASCADE`;
    await sql.end({ timeout: 5 });
  }
}

await probePglite();
const pg = await probePostgres();
if (!pg) {
  console.log(
    "NOTE: Dual-engine acceptance incomplete until Postgres probe runs.",
  );
  process.exitCode = 2;
}
