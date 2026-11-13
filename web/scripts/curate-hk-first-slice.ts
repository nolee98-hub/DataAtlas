/**
 * Operator-local curation for Increment 4 first public five.
 *
 * F13 rules:
 * - Append-only (no delete of evaluation_runs / verification_checks).
 * - Requires sealed observation JSON files (capturedAt === observedAt).
 * - Publish is a separate gate; default is upsert metadata only.
 * - O1 Shape B: after F13 fix, sources stay suspended until per-source restore.
 *
 * Usage:
 *   npx tsx --tsconfig tsconfig.json scripts/curate-hk-first-slice.ts \
 *     --sealed-dir ./sealed-observations
 *   npx tsx --tsconfig tsconfig.json scripts/curate-hk-first-slice.ts \
 *     --sealed-dir ./sealed-observations --publish
 *
 * Sealed file name: <sourceId>.json (e.g. HK-MTR-NEXTTRAIN.json)
 */
import fs from "node:fs";
import path from "node:path";
import { createDb } from "../src/db/client";
import * as schema from "../src/db/schema";
import {
  ingestSealedObservation,
  parseSealedObservation,
  requestPublish,
} from "../src/lib/publication";
import {
  assertSealedObservationHasNoSecrets,
  assertSealedSourceTextHasNoSecrets,
  SealedSecretError,
} from "../src/lib/sealed-secrets";
import type { FreshnessClass } from "../src/lib/trust/derive";

const TERMS = "https://data.gov.hk/en/terms-and-conditions";
const CHECKED_BY = "owner@local-increment4";
const ATTESTED_BY = "owner@local-increment4";

type CuratedMeta = {
  id: string;
  name: string;
  provider: string;
  category: string;
  docsUrl: string;
  publisherAuthorityUrl: string;
  endpointSample: string;
  freshnessClass: FreshnessClass;
  licenceNotes: string;
  use: string;
  howToStart: string;
  evalAppSuccess: string;
  evalRequiredParams: string;
  evalFormatCheck: string;
  format: string;
  tags: string[];
};

const SOURCES: CuratedMeta[] = [
  {
    id: "HK-MTR-NEXTTRAIN",
    name: "MTR Next Train Schedule",
    provider: "MTR Corporation",
    category: "Mobility",
    docsUrl: "https://data.gov.hk/en-data/dataset/mtr-data2-nexttrain-data",
    publisherAuthorityUrl:
      "https://data.gov.hk/en-data/dataset/mtr-data2-nexttrain-data",
    endpointSample:
      "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&sta=HOK",
    freshnessClass: "realtime",
    licenceNotes:
      "DATA.GOV.HK terms: allowed with conditions (attribution). Reviewed 2026-11-13.",
    use: "Show next-train times for an MTR line/station pair.",
    howToStart:
      "Call the publisher URL with your own client. Require line and sta query params.",
    evalAppSuccess: "PASS with line+sta; FAIL body without params (HTTP may still be 200)",
    evalRequiredParams: "line, sta required",
    evalFormatCheck: "JSON",
    format: "REST · JSON",
    tags: ["Hong Kong", "MTR", "Transport"],
  },
  {
    id: "HK-CTB-COMPANY",
    name: "Citybus Company Feed",
    provider: "Citybus Limited",
    category: "Mobility",
    docsUrl: "https://data.gov.hk/en-data/dataset/ctb-eta-transport-realtime-eta",
    publisherAuthorityUrl:
      "https://data.gov.hk/en-data/dataset/ctb-eta-transport-realtime-eta",
    endpointSample: "https://rt.data.gov.hk/v1/transport/citybus-nwfb/company/ctb",
    freshnessClass: "realtime",
    licenceNotes:
      "DATA.GOV.HK terms: allowed with conditions (attribution). Reviewed 2026-11-13.",
    use: "Read Citybus company metadata from the open JSON feed.",
    howToStart: "GET the company endpoint with your own client. No key required.",
    evalAppSuccess: "PASS JSON company payload",
    evalRequiredParams: "Path identifies company=ctb",
    evalFormatCheck: "JSON",
    format: "REST · JSON",
    tags: ["Hong Kong", "Citybus", "Transport"],
  },
  {
    id: "HK-CSD-115-01011",
    name: "C&SD Statistical Table API 115-01011",
    provider: "Census and Statistics Department",
    category: "Public data",
    docsUrl: "https://www.censtatd.gov.hk/en/web_table.html?id=115-01011",
    publisherAuthorityUrl: "https://www.censtatd.gov.hk/",
    endpointSample:
      "https://www.censtatd.gov.hk/api/get.php?id=115-01011&lang=en&full_series=1",
    freshnessClass: "periodic",
    licenceNotes:
      "DATA.GOV.HK terms apply for portal-listed data; confirm C&SD reuse notes on publisher site. Reviewed 2026-11-13.",
    use: "Pull a C&SD statistical series as JSON for analysis.",
    howToStart: "GET get.php with id, lang, and full_series as documented.",
    evalAppSuccess: "PASS JSON series",
    evalRequiredParams: "id, lang; full_series used",
    evalFormatCheck: "JSON",
    format: "REST · JSON",
    tags: ["Hong Kong", "C&SD", "Statistics"],
  },
  {
    id: "HK-TD-TRAFFIC-CSV",
    name: "TD Strategic Roads Traffic CSV",
    provider: "Transport Department",
    category: "Mobility",
    docsUrl:
      "https://data.gov.hk/en-data/dataset/hk-td-sm_4-traffic-data-strategic-major-roads",
    publisherAuthorityUrl:
      "https://data.gov.hk/en-data/dataset/hk-td-sm_4-traffic-data-strategic-major-roads",
    endpointSample:
      "https://static.data.gov.hk/td/traffic-data-strategic-major-roads/info/traffic_speed_volume_occ_info.csv",
    freshnessClass: "periodic",
    licenceNotes:
      "DATA.GOV.HK terms: allowed with conditions (attribution). Reviewed 2026-11-13.",
    use: "Download strategic road traffic CSV for mapping or analysis.",
    howToStart: "GET the static CSV URL with your own client; verify Content-Type.",
    evalAppSuccess: "PASS CSV body",
    evalRequiredParams: "Stable resource URL",
    evalFormatCheck: "CSV (text/csv)",
    format: "CSV",
    tags: ["Hong Kong", "Transport", "CSV"],
  },
  {
    id: "HK-HA-AE-ATTND",
    name: "HA A&E Attendance JSON",
    provider: "Hospital Authority",
    category: "Health",
    docsUrl:
      "https://data.gov.hk/en-data/dataset/hospital-hadata-service-ambulatory-community",
    publisherAuthorityUrl: "https://www.ha.org.hk/",
    endpointSample: "https://www.ha.org.hk/opendata/ae-attnd-en.json",
    freshnessClass: "periodic",
    licenceNotes:
      "DATA.GOV.HK terms + HA open data notices. Reviewed 2026-11-13.",
    use: "Read A&E attendance JSON for hospital capacity dashboards.",
    howToStart: "GET the HA open data JSON URL with your own client.",
    evalAppSuccess: "PASS JSON",
    evalRequiredParams: "Stable resource URL",
    evalFormatCheck: "JSON",
    format: "JSON",
    tags: ["Hong Kong", "Health", "HA"],
  },
];

function parseArgs(argv: string[]) {
  let sealedDir: string | null = null;
  let publish = false;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--sealed-dir") {
      sealedDir = argv[++i] ?? null;
    } else if (a === "--publish") {
      publish = true;
    }
  }
  return { sealedDir, publish };
}

async function upsertSource(
  db: Awaited<ReturnType<typeof createDb>>["db"],
  def: CuratedMeta,
) {
  const values = {
    id: def.id,
    name: def.name,
    providerName: def.provider,
    country: "Hong Kong",
    region: "East Asia",
    category: def.category,
    access: "Open" as const,
    price: "Open access",
    auth: "No key",
    coverage: "Hong Kong",
    freshness: def.freshnessClass === "realtime" ? "Near real-time" : "Periodic",
    format: def.format,
    description: `${def.name}. Curated KnowTheShape record with local BYOK evidence.`,
    docsUrl: def.docsUrl,
    endpointSample: def.endpointSample,
    icon: "↗",
    tags: def.tags,
    recordKind: "curated" as const,
    publisherAuthorityUrl: def.publisherAuthorityUrl,
    licenceUrl: TERMS,
    licenceNotes: def.licenceNotes,
    termsReviewedAt: new Date(),
    useCase: def.use,
    howToStart: def.howToStart,
    accessClarity: "Open GET; BYOK to publisher",
    docsClarity: "Official DATA.GOV.HK / publisher docs recorded",
    evalHttpNote: "HTTP status recorded in evaluation_runs",
    evalAppSuccess: def.evalAppSuccess,
    evalFormatCheck: def.evalFormatCheck,
    evalRequiredParams: def.evalRequiredParams,
    evalFreshnessEvidence: "Local observation timestamp on evaluation run",
    evalLastChecked: "operator sealed observation",
    knownFailure: "HTTP 200 is not application success without body checks",
    connectionGuide:
      "1) Open official docs. 2) Confirm licence. 3) Call publisher with your own client. KnowTheShape does not hold keys or proxy.",
    // O1 Shape B default: stay unpublished until explicit --publish after restore.
    published: false,
  };

  const { published: _published, ...metaForUpdate } = values;
  await db.insert(schema.sources).values(values).onConflictDoUpdate({
    target: schema.sources.id,
    set: {
      ...metaForUpdate,
      // Do not clear suspension or force publish via metadata upsert.
      updatedAt: new Date(),
    },
  });
}

async function main() {
  const { sealedDir, publish } = parseArgs(process.argv.slice(2));
  if (!sealedDir) {
    console.error(
      "Refusing to curate without --sealed-dir <path> (F13 / O2 A).",
    );
    process.exit(2);
  }
  const absDir = path.resolve(sealedDir);
  if (!fs.existsSync(absDir) || !fs.statSync(absDir).isDirectory()) {
    console.error(`sealed dir not found: ${absDir}`);
    process.exit(2);
  }

  const handle = await createDb();
  try {
    for (const def of SOURCES) {
      await upsertSource(handle.db, def);

      const sealedPath = path.join(absDir, `${def.id}.json`);
      if (!fs.existsSync(sealedPath)) {
        console.warn(`No sealed file for ${def.id} at ${sealedPath} — skip ingest`);
        continue;
      }

      const text = fs.readFileSync(sealedPath, "utf8");
      // Scan raw text before JSON.parse so parser errors cannot echo secrets.
      assertSealedSourceTextHasNoSecrets(text);
      let raw: unknown;
      try {
        raw = JSON.parse(text);
      } catch {
        throw new Error(`${sealedPath}: sealed observation is not valid JSON`);
      }
      assertSealedObservationHasNoSecrets(raw);
      let sealed;
      try {
        sealed = parseSealedObservation(raw);
      } catch {
        throw new Error(
          `${sealedPath}: sealed observation failed schema validation`,
        );
      }
      if (sealed.sourceId !== def.id) {
        throw new Error(
          `${sealedPath}: sourceId ${sealed.sourceId} !== ${def.id}`,
        );
      }

      const ingested = await ingestSealedObservation(handle.db, {
        sealed,
        checkedBy: CHECKED_BY,
        freshnessClass: def.freshnessClass,
        docsUrlSnapshot: def.docsUrl,
        licenceUrlSnapshot: TERMS,
        licenceNotesSnapshot: def.licenceNotes,
        attestedBy: ATTESTED_BY,
        evidenceNotes: `Increment 4 sealed observation ${sealed.observationId}`,
      });
      console.log(
        `${ingested.idempotent ? "Idempotent" : "Ingested"} ${def.id} · run=${ingested.evaluationRunId} · check=${ingested.checkId}`,
      );

      if (publish) {
        const result = await requestPublish(handle.db, {
          sourceId: def.id,
          publishedBy: CHECKED_BY,
        });
        console.log(`Published ${def.id} · trust=${result.trustStatus}`);
      } else {
        console.log(
          `Left unpublished ${def.id} (pass --publish only after O1 restore criteria)`,
        );
      }
    }
  } finally {
    await handle.close();
  }
}

main().catch((err) => {
  // Message-only: avoid dumping parser/Zod structures that may embed values.
  const message =
    err instanceof SealedSecretError || err instanceof Error
      ? err.message
      : "curate failed";
  console.error(message);
  process.exit(1);
});
