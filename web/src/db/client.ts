import fs from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { drizzle as drizzlePostgres } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/db/schema";
import type { CatalogDb } from "@/lib/catalog-repository";

export type DbHandle = {
  db: CatalogDb;
  kind: "postgres" | "pglite";
  /** Close underlying connections when needed (scripts / tests). */
  close: () => Promise<void>;
};

function pgliteDataDir(): string {
  if (process.env.KTS_PGLITE_DATA_DIR?.trim()) {
    return path.resolve(/* turbopackIgnore: true */ process.env.KTS_PGLITE_DATA_DIR);
  }
  // Statically scoped under cwd/.data so Turbopack does not trace the whole repo.
  return path.join(process.cwd(), ".data", "pglite");
}

/**
 * Prefer DATABASE_URL (PostgreSQL). Otherwise use durable PGlite under `.data/pglite`
 * so local/dev/E2E work without Docker.
 */
export async function createDb(): Promise<DbHandle> {
  const url = process.env.DATABASE_URL?.trim();

  if (url) {
    const sql = postgres(url, { max: 5 });
    const db = drizzlePostgres(sql, { schema }) as unknown as CatalogDb;
    return {
      db,
      kind: "postgres",
      close: async () => {
        await sql.end({ timeout: 5 });
      },
    };
  }

  const dir = pgliteDataDir();
  fs.mkdirSync(dir, { recursive: true });
  const client = await PGlite.create(dir);
  const db = drizzlePglite(client, { schema }) as unknown as CatalogDb;
  return {
    db,
    kind: "pglite",
    close: async () => {
      await client.close();
    },
  };
}

/** PGlite client only — used by migrate script before Drizzle wrap. */
export async function createPgliteRaw() {
  const dir = pgliteDataDir();
  fs.mkdirSync(dir, { recursive: true });
  return PGlite.create(dir);
}
