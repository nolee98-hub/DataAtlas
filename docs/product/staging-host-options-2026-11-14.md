# Staging host and database options (2026-11-14)

**Mode:** Explanation. This note does not authorize Staging C, create accounts, or spend money.  
**Read:** 2026-11-14. Prices below are vendor list prices from the linked pages on that date. They are not a measured bill for KnowTheShape.  
**App constraint (read from code):** `web/src/db/client.ts` uses PostgreSQL when `DATABASE_URL` is set (`postgres` driver, pool max 5, Drizzle). With no URL it uses local PGlite. Migrations in `web/drizzle/` are PostgreSQL (`uuid`, `jsonb`, `gen_random_uuid()`). No `CREATE EXTENSION` in those files. D-027 proved migrate on local PostgreSQL 18.7 database `knowtheshape_migrate_proof` only.

## What has to match

A staging database has to speak PostgreSQL. MySQL, SQLite-only hosts, and document stores do not run these migrations.

The staging database must be a new database. It must not be `knowtheshape_migrate_proof`, and it must not reuse that proof role. Suggested name is `knowtheshape_staging`.

Prefer PostgreSQL 18 so the engine matches the D-027 proof. If the host only offers 15, 16, or 17, record `SELECT version()` after migrate and re-check the four product constraints. The migration SQL read here does not use a PostgreSQL 18-only feature.

Put the app and the database in the same region. Hong Kong has almost no cheap managed Postgres. Singapore is the nearest region these vendors actually list for Postgres. Vercel can run Functions in Hong Kong (`hkg1`), but the default for a new project is Washington, D.C. (`iad1`). A Hong Kong function talking to a Singapore database pays a cross-region hop. For this catalog, pin the function to Singapore (`sin1`) if the database is in Singapore.

`postgres` with `max: 5` on a serverless host can open many connections. Use the host's pooled connection string for the app. Use a direct string only for `drizzle-kit migrate`. Do not log either string.

Do not turn on a host's auth, storage API, or data API as part of staging. Those products are a different scope (accounts, and a second way to read the catalog). Connect with `DATABASE_URL` only.

## Options

| Option | What it is | List price read 2026-11-14 | Postgres fit | Asia | Stop the bill | Judgment |
|---|---|---|---|---|---|---|
| Local only | Existing `web/` plus PGlite or local Postgres | $0 | Already proven for D-027 on 18.7 | Laptop | Nothing to delete | Best if the owner refuses hosting spend. No public URL. |
| Neon Free + Vercel Hobby | Managed Postgres plus native Next.js | Neon $0. Vercel Hobby $0 | Neon supports 14 through 18. Docs say 18.7 was available on Neon the same day as the 2026-11-12 Postgres release | Neon Postgres in Singapore (`aws-ap-southeast-1`). No Hong Kong region on the Neon region page. Vercel has `hkg1` and `sin1` | Delete the Neon project. Hobby has no card and cannot buy overage. Exceeding Hobby caps pauses usage | Best $0 pair if Hobby's non-commercial rule is acceptable. See the caveat below. |
| Neon Launch + Vercel Pro | Same pair, paid | Neon Launch is usage-priced, no monthly minimum on the plans page (compute $0.106/CU-hour, storage $0.35/GB-month). Invoices under $0.50 are not collected. Vercel Pro is $20/month with $20 usage credit. New teams default to a $200 on-demand budget unless you lower it | Same Postgres 18 | Same regions | Delete both projects. On Vercel Pro, set a hard spend limit before the first deploy. Neon Launch has spending notifications | Use this if the public site might count as commercial. Do not leave the $200 default budget in place. |
| Render, Singapore | One platform for the Next app and Postgres | Free Postgres $0, then it expires. Smallest paid Postgres on the pricing page is $6/month (256 MB RAM). Storage on paid instances is $0.30/GB | New instances offer major versions 13 through 18 | Oregon, Ohio, Virginia, Frankfurt, Singapore | Delete the service. Free databases are deleted after expiry plus 14 days if you do not upgrade | Fine as a single platform. The free database is a bad default because it expires. |
| Supabase, database only | Postgres connection string. Leave Auth, Storage, and the Data API unused | Free $0, 500 MB, 2 active projects. Pro from $25/month for one Micro database, spend cap on by default | Platform default described as Postgres 17 in the 2026 self-host changelog. This review did not find a hosted Postgres 18 picker | Singapore `ap-southeast-1` is on the region page. The public region list does not include Hong Kong. An API enum mentions `ap-east-1`. Treat Hong Kong as unverified | Pause or delete the project | Works, with two traps. Free projects pause after a week of low activity. The extra Supabase products are easy to turn on by mistake. |
| Railway | App and Postgres on one usage bill | Free plan $0 with $1/month usage. Hobby $5/month including $5 usage. RAM $10/GB-month, CPU $20/vCPU-month, volume $0.15/GB-month | Postgres template exists. Version was not confirmed on a vendor page in this pass | Region list was not confirmed in this pass | Set a hard usage limit. It shuts deployments down at the limit. Delete the project to end the subscription | Predictable only after you set the limit. Two always-on services can eat the $5 credit. Weaker spec match than Neon on version evidence. |
| Cloudflare Workers | Next.js through the OpenNext adapter, database elsewhere (Hyperdrive) | Workers Free $0, 100,000 requests/day, 10 ms CPU per invocation. Workers Paid $5/month minimum | Hyperdrive proxies to Postgres. It is not itself the catalog database | Global isolates. Database region is whatever Postgres you attach | Downgrade or delete the worker | The free CPU limit is a poor fit for a Next.js server render plus a database query. Extra adapter work. Skip for the first staging. |

Sources, all read 2026-11-14:

- Neon plans, pricing, regions, and version support: https://neon.com/docs/introduction/plans , https://neon.com/pricing , https://neon.com/docs/introduction/regions , https://neon.com/docs/postgresql/postgres-version-support
- Vercel Hobby, fair use, pricing, regions: https://vercel.com/docs/plans/hobby , https://vercel.com/docs/limits/fair-use-guidelines , https://vercel.com/pricing , https://vercel.com/docs/regions
- Render pricing, free limits, regions: https://render.com/pricing , https://render.com/docs/free , https://render.com/docs/postgresql-creating-connecting
- Supabase pricing, pausing, regions: https://supabase.com/pricing , https://supabase.com/docs/guides/platform/free-project-pausing , https://supabase.com/docs/guides/platform/regions
- Railway plans: https://docs.railway.com/pricing/plans
- Cloudflare Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/

## Prices, and what they are not

These numbers are list prices. They do not include tax. They are not a forecast of this app's bill, because there is no staging traffic to measure.

A number here would change the recommendation only if the default pair's list price already sat above a ceiling the owner sets, or if the free tier deleted data on a timer. Neon Free suspends compute when a project uses 100 CU-hours or 5 GB of transfer in a month. The plans page says that does not delete data. Render's free Postgres expires 30 days after creation and is deleted after a further 14 days unless you upgrade. That expiry is why Render Free is not the default.

Vercel Hobby fair use, quoted from Vercel's own guidelines page. "Hobby teams are restricted to non-commercial personal use only. All commercial usage of the platform requires either a Pro or Enterprise plan." The terms also say Vercel may shut down a Hobby deployment without notice. A sample catalog with no payments and no ads can still be argued either way, because KnowTheShape is a product the owner may later charge for. That call is the owner's.

Neon Free does not require a credit card, according to the pricing FAQ. There is no spending notification on Free. Launch adds notifications. The ceiling on Free is the allowance, not a dollar cap you type in.

## Recommendation

If the owner later authorizes Staging C and wants the bill to stay at $0, use a new Neon project on Postgres 18 in Singapore, database name `knowtheshape_staging`, plus Vercel Hobby with Functions pinned to `sin1`. Keep Deployment Protection on for the preview. Put `DATABASE_URL` only in host secrets. Run migrate once with a direct connection, then point the app at the pooled connection. Delete both projects to end the setup.

If the owner treats any public product site as commercial, skip Hobby. Use Vercel Pro and set the on-demand budget to the ceiling before deploy. Pair it with Neon Free until usage forces Launch.

If the owner wants one vendor and will pay a few dollars, use Render in Singapore on the $6 Postgres plan, not the expiring free database. Still use a new database name. Still do not restore sources.

Local `web/` remains the right place for Experiment 1 if the owner does not want a public URL. This note does not resume Experiment 1.

## Explicit non-actions

No account was created. No card was added. No database was provisioned. Staging C stays unauthorized. D-026 and D-027 are unchanged.
