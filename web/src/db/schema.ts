import {
  pgTable,
  text,
  timestamp,
  uuid,
  boolean,
  jsonb,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/**
 * Phase 1 catalog schema (Increment 4 ledger fields included).
 */

export const providers = pgTable("providers", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  website: text("website"),
  countryFocus: text("country_focus"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const sources = pgTable("sources", {
  id: text("id").primaryKey(),
  providerId: uuid("provider_id").references(() => providers.id),
  name: text("name").notNull(),
  providerName: text("provider_name").notNull(),
  country: text("country").notNull(),
  region: text("region").notNull(),
  category: text("category").notNull(),
  access: text("access").notNull(),
  price: text("price").notNull(),
  auth: text("auth").notNull(),
  coverage: text("coverage").notNull(),
  freshness: text("freshness").notNull(),
  format: text("format").notNull(),
  description: text("description").notNull(),
  docsUrl: text("docs_url"),
  endpointSample: text("endpoint_sample"),
  icon: text("icon"),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  recordKind: text("record_kind").notNull().default("sample"),
  publisherAuthorityUrl: text("publisher_authority_url"),
  licenceUrl: text("licence_url"),
  licenceNotes: text("licence_notes"),
  termsReviewedAt: timestamp("terms_reviewed_at", { withTimezone: true }),
  useCase: text("use_case").notNull(),
  howToStart: text("how_to_start").notNull(),
  accessClarity: text("access_clarity").notNull(),
  docsClarity: text("docs_clarity").notNull(),
  evalHttpNote: text("eval_http_note").notNull(),
  evalAppSuccess: text("eval_app_success").notNull(),
  evalFormatCheck: text("eval_format_check").notNull(),
  evalRequiredParams: text("eval_required_params").notNull(),
  evalFreshnessEvidence: text("eval_freshness_evidence").notNull(),
  evalLastChecked: text("eval_last_checked").notNull(),
  knownFailure: text("known_failure").notNull(),
  connectionGuide: text("connection_guide").notNull(),
  published: boolean("published").notNull().default(true),
  verificationSuspendedAt: timestamp("verification_suspended_at", {
    withTimezone: true,
  }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const evaluationRuns = pgTable(
  "evaluation_runs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sourceId: text("source_id")
      .notNull()
      .references(() => sources.id),
    targetUrl: text("target_url").notNull(),
    httpMethod: text("http_method").notNull(),
    requestParamsSanitized: jsonb("request_params_sanitized")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}),
    evaluatedAt: timestamp("evaluated_at", { withTimezone: true }).notNull(),
    httpStatus: text("http_status"),
    contentType: text("content_type"),
    applicationResult: text("application_result"),
    responseSummary: text("response_summary").notNull(),
    ruleVersion: text("rule_version").notNull(),
    overallStatus: text("overall_status").notNull(),
    dimensions: jsonb("dimensions").$type<Record<string, unknown>>().notNull(),
    explanation: jsonb("explanation").$type<Record<string, unknown>>().notNull(),
    recordKind: text("record_kind").notNull().default("sample"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (t) => [uniqueIndex("evaluation_runs_id_source_id_uidx").on(t.id, t.sourceId)],
);

export const observationAttestations = pgTable(
  "observation_attestations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    observationId: text("observation_id").notNull(),
    sourceId: text("source_id")
      .notNull()
      .references(() => sources.id),
    observedAt: timestamp("observed_at", { withTimezone: true }).notNull(),
    observationActor: text("observation_actor").notNull(),
    evaluationRunId: uuid("evaluation_run_id").notNull(),
    observationPayload: jsonb("observation_payload")
      .$type<Record<string, unknown>>()
      .notNull(),
    docsUrlSnapshot: text("docs_url_snapshot").notNull(),
    licenceUrlSnapshot: text("licence_url_snapshot").notNull(),
    contentDigest: text("content_digest").notNull(),
    attestedAt: timestamp("attested_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    attestedBy: text("attested_by").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (t) => [
    uniqueIndex("observation_attestations_observation_id_uidx").on(
      t.observationId,
    ),
    uniqueIndex("observation_attestations_id_source_uidx").on(t.id, t.sourceId),
    uniqueIndex("observation_attestations_run_source_uidx").on(
      t.evaluationRunId,
      t.sourceId,
    ),
  ],
);

export const verificationChecks = pgTable("verification_checks", {
  id: uuid("id").defaultRandom().primaryKey(),
  sourceId: text("source_id")
    .notNull()
    .references(() => sources.id),
  checkedAt: timestamp("checked_at", { withTimezone: true }).notNull(),
  checkedBy: text("checked_by").notNull(),
  scope: text("scope").notNull(),
  result: text("result").notNull(),
  evaluationRunId: uuid("evaluation_run_id"),
  publisherIdentityOk: boolean("publisher_identity_ok"),
  docsUrlRecorded: boolean("docs_url_recorded"),
  docsUrlSnapshot: text("docs_url_snapshot"),
  licenceReviewed: boolean("licence_reviewed"),
  licenceUrlSnapshot: text("licence_url_snapshot"),
  licenceNotesSnapshot: text("licence_notes_snapshot"),
  freshnessClass: text("freshness_class"),
  freshUntil: timestamp("fresh_until", { withTimezone: true }),
  evidenceNotes: text("evidence_notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
