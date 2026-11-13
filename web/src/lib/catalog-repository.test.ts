import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { SAMPLE_SOURCES } from "@/data/sample-sources";
import * as schema from "@/db/schema";
import { mapSourceRow, sourceToInsert } from "@/db/mappers";
import { applySqlMigrations } from "@/db/migrate-sql";
import {
  createCatalogRepository,
  type CatalogDb,
} from "@/lib/catalog-repository";
import { publicLabel, searchSources } from "@/lib/catalog";

describe("mapSourceRow", () => {
  it("round-trips a sample source through insert shape", () => {
    const sample = SAMPLE_SOURCES.find((s) => s.id === "HK-MOB-002")!;
    const insert = sourceToInsert(sample);
    const mapped = mapSourceRow({
      ...insert,
      providerId: null,
      termsReviewedAt: null,
      verificationSuspendedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    expect(mapped.id).toBe("HK-MOB-002");
    expect(mapped.evalAppSuccess).toContain("Fail");
    expect(mapped.recordKind).toBe("sample");
    expect(publicLabel(mapped)).toBe("Sample listing");
  });
});

describe("catalog repository (PGlite)", () => {
  let client: PGlite;
  let db: CatalogDb;
  let repo: ReturnType<typeof createCatalogRepository>;

  beforeAll(async () => {
    client = new PGlite();
    db = drizzle(client, { schema }) as unknown as CatalogDb;
    await applySqlMigrations(client);
    for (const source of SAMPLE_SOURCES) {
      await db.insert(schema.sources).values(sourceToInsert(source));
    }
    repo = createCatalogRepository(db);
  });

  afterAll(async () => {
    await client.close();
  });

  it("lists published sources from the database", async () => {
    const all = await repo.listSources();
    expect(all.length).toBe(SAMPLE_SOURCES.length);
    expect(all.every((s) => s.recordKind === "sample")).toBe(true);
  });

  it("gets a source by id with Access Evaluation fields", async () => {
    const source = await repo.getSourceById("JP-PUB-014");
    expect(source?.evalRequiredParams.toLowerCase()).toContain("appid");
    expect(source?.connectionGuide.toLowerCase()).toContain("knowtheshape");
  });

  it("supports search shortlist over DB-backed records", async () => {
    const all = await repo.listSources();
    const { results } = searchSources(all, {
      q: "Hong Kong transport arrivals",
      limit: 5,
    });
    expect(results.some((s) => s.id === "HK-MOB-002")).toBe(true);
  });
});
