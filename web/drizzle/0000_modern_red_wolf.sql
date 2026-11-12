CREATE TABLE "providers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"website" text,
	"country_focus" text,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "sources" (
	"id" text PRIMARY KEY NOT NULL,
	"provider_id" uuid,
	"name" text NOT NULL,
	"provider_name" text NOT NULL,
	"country" text NOT NULL,
	"region" text NOT NULL,
	"category" text NOT NULL,
	"access" text NOT NULL,
	"price" text NOT NULL,
	"auth" text NOT NULL,
	"coverage" text NOT NULL,
	"freshness" text NOT NULL,
	"format" text NOT NULL,
	"description" text NOT NULL,
	"docs_url" text,
	"endpoint_sample" text,
	"icon" text,
	"tags" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"record_kind" text DEFAULT 'sample' NOT NULL,
	"use_case" text NOT NULL,
	"how_to_start" text NOT NULL,
	"access_clarity" text NOT NULL,
	"docs_clarity" text NOT NULL,
	"eval_http_note" text NOT NULL,
	"eval_app_success" text NOT NULL,
	"eval_format_check" text NOT NULL,
	"eval_required_params" text NOT NULL,
	"eval_freshness_evidence" text NOT NULL,
	"eval_last_checked" text NOT NULL,
	"known_failure" text NOT NULL,
	"connection_guide" text NOT NULL,
	"published" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "verification_checks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_id" text NOT NULL,
	"checked_at" timestamp with time zone NOT NULL,
	"checked_by" text NOT NULL,
	"scope" text NOT NULL,
	"result" text NOT NULL,
	"evidence_notes" text,
	"created_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "sources" ADD CONSTRAINT "sources_provider_id_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "public"."providers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "verification_checks" ADD CONSTRAINT "verification_checks_source_id_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."sources"("id") ON DELETE no action ON UPDATE no action;