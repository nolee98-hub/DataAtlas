ALTER TABLE "sources" ADD COLUMN IF NOT EXISTS "verification_suspended_at" timestamp with time zone;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "observation_attestations" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "observation_id" text NOT NULL,
  "source_id" text NOT NULL,
  "observed_at" timestamp with time zone NOT NULL,
  "observation_actor" text NOT NULL,
  "evaluation_run_id" uuid NOT NULL,
  "observation_payload" jsonb NOT NULL,
  "docs_url_snapshot" text NOT NULL,
  "licence_url_snapshot" text NOT NULL,
  "content_digest" text NOT NULL,
  "attested_at" timestamp with time zone DEFAULT now() NOT NULL,
  "attested_by" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "observation_attestations_observation_id_uidx" ON "observation_attestations" ("observation_id");
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "observation_attestations_id_source_uidx" ON "observation_attestations" ("id", "source_id");
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "observation_attestations_run_source_uidx" ON "observation_attestations" ("evaluation_run_id", "source_id");
--> statement-breakpoint
ALTER TABLE "observation_attestations" ADD CONSTRAINT "observation_attestations_source_fk" FOREIGN KEY ("source_id") REFERENCES "sources" ("id");
--> statement-breakpoint
ALTER TABLE "observation_attestations" ADD CONSTRAINT "observation_attestations_run_source_fk" FOREIGN KEY ("evaluation_run_id", "source_id") REFERENCES "evaluation_runs" ("id", "source_id");
