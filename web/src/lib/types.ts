import { z } from "zod";

export const RecordKindSchema = z.enum(["sample", "curated"]);
export type RecordKind = z.infer<typeof RecordKindSchema>;

export {
  TrustStatusSchema,
  type TrustStatus,
  FreshnessClassSchema,
  type FreshnessClass,
} from "@/lib/trust/derive";

export const AccessModelSchema = z.enum(["Open", "Key", "Commercial"]);
export type AccessModel = z.infer<typeof AccessModelSchema>;

export function parseAccessModels(raw: string[]): AccessModel[] {
  const out: AccessModel[] = [];
  for (const value of raw) {
    const parsed = AccessModelSchema.safeParse(value);
    if (parsed.success) out.push(parsed.data);
  }
  return out;
}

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
  published: z.boolean().optional(),
  publisherAuthorityUrl: z.string().optional(),
  licenceUrl: z.string().optional(),
  licenceNotes: z.string().optional(),
  /** ISO timestamp when O1 Shape B suspension is active; not a Trust enum. */
  verificationSuspendedAt: z.string().datetime().nullable().optional(),
});

export type SourceRecord = z.infer<typeof SourceRecordSchema>;

export type CatalogSourceView = SourceRecord & {
  trustStatus: import("@/lib/trust/derive").TrustStatus;
  /** Latest curated evaluation fields when ledger-backed (F18 E2). */
  evaluationOverall?: string | null;
  evaluationRequired?: string | null;
  evaluationFormat?: string | null;
  evaluationCheckedAt?: string | null;
};

export type CatalogFilters = {
  q?: string;
  regions?: string[];
  categories?: string[];
  access?: AccessModel[];
  sampleOnly?: boolean;
  limit?: number;
};
