CREATE TABLE "evaluation_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_id" text NOT NULL,
	"target_url" text NOT NULL,
	"http_method" text NOT NULL,
	"request_params_sanitized" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"evaluated_at" timestamp with time zone NOT NULL,
	"http_status" text,
	"content_type" text,
	"application_result" text,
	"response_summary" text NOT NULL,
	"rule_version" text NOT NULL,
	"overall_status" text NOT NULL,
	"dimensions" jsonb NOT NULL,
	"explanation" jsonb NOT NULL,
	"record_kind" text DEFAULT 'sample' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "evaluation_runs" ADD CONSTRAINT "evaluation_runs_source_id_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."sources"("id") ON DELETE no action ON UPDATE no action;
