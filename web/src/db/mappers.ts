import type { sources } from "@/db/schema";
import type { AccessModel, RecordKind, SourceRecord } from "@/lib/types";
import { AccessModelSchema, RecordKindSchema } from "@/lib/types";

type SourceRow = typeof sources.$inferSelect;

export function mapSourceRow(row: SourceRow): SourceRecord {
  const access = AccessModelSchema.parse(row.access) as AccessModel;
  const recordKind = RecordKindSchema.parse(row.recordKind) as RecordKind;
  const tags = Array.isArray(row.tags) ? row.tags.map(String) : [];

  return {
    id: row.id,
    name: row.name,
    provider: row.providerName,
    country: row.country,
    region: row.region,
    category: row.category,
    access,
    price: row.price,
    auth: row.auth,
    coverage: row.coverage,
    freshness: row.freshness,
    format: row.format,
    description: row.description,
    docsUrl: row.docsUrl ?? "",
    endpointSample: row.endpointSample ?? "",
    icon: row.icon ?? "◫",
    tags,
    recordKind,
    use: row.useCase,
    howToStart: row.howToStart,
    accessClarity: row.accessClarity,
    docsClarity: row.docsClarity,
    evalHttpNote: row.evalHttpNote,
    evalAppSuccess: row.evalAppSuccess,
    evalFormatCheck: row.evalFormatCheck,
    evalRequiredParams: row.evalRequiredParams,
    evalFreshnessEvidence: row.evalFreshnessEvidence,
    evalLastChecked: row.evalLastChecked,
    knownFailure: row.knownFailure,
    connectionGuide: row.connectionGuide,
    published: row.published,
    publisherAuthorityUrl: row.publisherAuthorityUrl ?? undefined,
    licenceUrl: row.licenceUrl ?? undefined,
    licenceNotes: row.licenceNotes ?? undefined,
    verificationSuspendedAt: row.verificationSuspendedAt
      ? row.verificationSuspendedAt.toISOString()
      : null,
  };
}

export function sourceToInsert(source: SourceRecord) {
  return {
    id: source.id,
    name: source.name,
    providerName: source.provider,
    country: source.country,
    region: source.region,
    category: source.category,
    access: source.access,
    price: source.price,
    auth: source.auth,
    coverage: source.coverage,
    freshness: source.freshness,
    format: source.format,
    description: source.description,
    docsUrl: source.docsUrl || null,
    endpointSample: source.endpointSample || null,
    icon: source.icon,
    tags: source.tags,
    recordKind: source.recordKind,
    useCase: source.use,
    howToStart: source.howToStart,
    accessClarity: source.accessClarity,
    docsClarity: source.docsClarity,
    evalHttpNote: source.evalHttpNote,
    evalAppSuccess: source.evalAppSuccess,
    evalFormatCheck: source.evalFormatCheck,
    evalRequiredParams: source.evalRequiredParams,
    evalFreshnessEvidence: source.evalFreshnessEvidence,
    evalLastChecked: source.evalLastChecked,
    knownFailure: source.knownFailure,
    connectionGuide: source.connectionGuide,
    published:
      source.recordKind === "sample" ? true : (source.published ?? false),
    publisherAuthorityUrl: source.publisherAuthorityUrl ?? null,
    licenceUrl: source.licenceUrl ?? null,
    licenceNotes: source.licenceNotes ?? null,
    verificationSuspendedAt: source.verificationSuspendedAt
      ? new Date(source.verificationSuspendedAt)
      : null,
  };
}
