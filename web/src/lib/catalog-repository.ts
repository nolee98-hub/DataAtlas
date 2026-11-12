import { eq } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import * as schema from "@/db/schema";
import { mapSourceRow } from "@/db/mappers";
import type { SourceRecord } from "@/lib/types";

export type CatalogDb =
  | PostgresJsDatabase<typeof schema>
  | PgliteDatabase<typeof schema>;

export function createCatalogRepository(db: CatalogDb) {
  return {
    async listSources(): Promise<SourceRecord[]> {
      const rows = await db
        .select()
        .from(schema.sources)
        .where(eq(schema.sources.published, true));
      return rows.map(mapSourceRow);
    },

    async getSourceById(id: string): Promise<SourceRecord | undefined> {
      const rows = await db
        .select()
        .from(schema.sources)
        .where(eq(schema.sources.id, id))
        .limit(1);
      const row = rows[0];
      return row ? mapSourceRow(row) : undefined;
    },
  };
}

export type CatalogRepository = ReturnType<typeof createCatalogRepository>;
