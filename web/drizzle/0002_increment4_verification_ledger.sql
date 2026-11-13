ALTER TABLE "sources" ADD COLUMN IF NOT EXISTS "publisher_authority_url" text;
--> statement-breakpoint
ALTER TABLE "sources" ADD COLUMN IF NOT EXISTS "licence_url" text;
--> statement-breakpoint
ALTER TABLE "sources" ADD COLUMN IF NOT EXISTS "licence_notes" text;
--> statement-breakpoint
ALTER TABLE "sources" ADD COLUMN IF NOT EXISTS "terms_reviewed_at" timestamp with time zone;
--> statement-breakpoint
UPDATE "sources" SET "record_kind" = 'curated' WHERE "record_kind" IN ('unverified', 'verified');
--> statement-breakpoint
UPDATE "evaluation_runs" SET "record_kind" = 'curated' WHERE "record_kind" = 'unverified';
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD COLUMN IF NOT EXISTS "evaluation_run_id" uuid;
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD COLUMN IF NOT EXISTS "publisher_identity_ok" boolean;
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD COLUMN IF NOT EXISTS "docs_url_recorded" boolean;
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD COLUMN IF NOT EXISTS "docs_url_snapshot" text;
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD COLUMN IF NOT EXISTS "licence_reviewed" boolean;
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD COLUMN IF NOT EXISTS "licence_url_snapshot" text;
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD COLUMN IF NOT EXISTS "licence_notes_snapshot" text;
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD COLUMN IF NOT EXISTS "freshness_class" text;
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD COLUMN IF NOT EXISTS "fresh_until" timestamp with time zone;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "evaluation_runs_id_source_id_uidx" ON "evaluation_runs" ("id", "source_id");
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD CONSTRAINT "verification_checks_run_source_fk" FOREIGN KEY ("evaluation_run_id", "source_id") REFERENCES "evaluation_runs" ("id", "source_id");
--> statement-breakpoint
ALTER TABLE "verification_checks" ADD CONSTRAINT "verification_checks_complete_integrity_chk" CHECK ("result" <> 'complete' OR ("evaluation_run_id" IS NOT NULL AND "fresh_until" IS NOT NULL AND "freshness_class" IS NOT NULL AND "fresh_until" > "checked_at"));
