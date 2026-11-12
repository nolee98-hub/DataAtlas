import fs from "node:fs";
import path from "node:path";

type SqlExecutor = {
  exec: (sql: string) => Promise<unknown>;
  query: (
    sql: string,
    params?: unknown[],
  ) => Promise<{ rows: Array<Record<string, unknown>> }>;
};

async function migrationApplied(client: SqlExecutor, file: string) {
  const existing = await client.query(
    "SELECT filename FROM _kts_migrations WHERE filename = $1",
    [file],
  );
  return existing.rows.length > 0;
}

async function markApplied(client: SqlExecutor, file: string) {
  await client.query(
    "INSERT INTO _kts_migrations (filename) VALUES ($1) ON CONFLICT DO NOTHING",
    [file],
  );
}

/**
 * Apply Drizzle SQL migration files once. Works with PGlite.
 * Records applied filenames in `_kts_migrations`.
 */
export async function applySqlMigrations(
  client: SqlExecutor,
  migrationsDir = path.join(process.cwd(), "drizzle"),
): Promise<void> {
  await client.exec(`
    CREATE TABLE IF NOT EXISTS _kts_migrations (
      filename text PRIMARY KEY,
      applied_at timestamptz DEFAULT now()
    );
  `);

  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  for (const file of files) {
    if (await migrationApplied(client, file)) continue;

    // Heal only the initial schema migration if tables exist but were untracked.
    if (file.startsWith("0000_")) {
      const providers = await client.query(
        `SELECT 1 AS ok FROM information_schema.tables
         WHERE table_schema = 'public' AND table_name = 'providers'`,
      );
      if (providers.rows.length > 0) {
        await markApplied(client, file);
        continue;
      }
    }

    const raw = fs.readFileSync(path.join(migrationsDir, file), "utf8");
    const statements = raw
      .split("--> statement-breakpoint")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      for (const statement of statements) {
        await client.exec(statement);
      }
      await markApplied(client, file);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (/already exists/i.test(message)) {
        await markApplied(client, file);
        continue;
      }
      throw err;
    }
  }
}
