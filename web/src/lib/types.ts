import { z } from "zod";

export const RecordKindSchema = z.enum(["sample", "unverified", "verified"]);
export type RecordKind = z.infer<typeof RecordKindSchema>;

export const AccessModelSchema = z.enum(["Open", "Key", "Commercial"]);
export type AccessModel = z.infer<typeof AccessModelSchema>;

export const SourceRecordSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  provider: z.string().min(1),
  country: z.string().min(1),
  region: z.string().min(1),
  category: z.string().min(1),
  access: AccessModelSchema,
  price: z.string(),
  auth: z.string(),
  coverage: z.string(),
  freshness: z.string(),
  format: z.string(),
  description: z.string(),
  docsUrl: z.string().url().or(z.literal("")),
  endpointSample: z.string(),
  icon: z.string(),
  tags: z.array(z.string()),
  recordKind: RecordKindSchema,
  use: z.string(),
  howToStart: z.string(),
  accessClarity: z.string(),
  docsClarity: z.string(),
  evalHttpNote: z.string(),
  evalAppSuccess: z.string(),
  evalFormatCheck: z.string(),
  evalRequiredParams: z.string(),
  evalFreshnessEvidence: z.string(),
  evalLastChecked: z.string(),
  knownFailure: z.string(),
  connectionGuide: z.string(),
});

export type SourceRecord = z.infer<typeof SourceRecordSchema>;

export type CatalogFilters = {
  q?: string;
  regions?: string[];
  categories?: string[];
  access?: AccessModel[];
  sampleOnly?: boolean;
  limit?: number;
};
