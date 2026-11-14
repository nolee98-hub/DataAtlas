# Staging Buy verification (2026-11-14)

**Status:** Evidence for a future Level 3 decision. **Not authorized. Not provisioned.**  
**Owner stance recorded:** Buy, not Build. Priority stack for verification:

1. Neon + Vercel Pro (primary)
2. Railway (fallback)
3. Render (cost comparison baseline)

**Read date for vendor pages:** 2026-11-14. Prices are list prices, not a KnowTheShape bill.  
**App fact (measured in repo):** `web/src/db/client.ts` uses `DATABASE_URL` with `postgres` (`max: 5`) and Drizzle. Migrations live in `web/drizzle/`. The local proof database `knowtheshape_migrate_proof` must not become staging.

## Verdict on the five checks

| # | Check | Result for primary path (Neon + Vercel Pro) |
|---|---|---|
| 1 | Vercel Hobby terms | **Do not use Hobby.** Prefer Pro. See below. |
| 2 | Neon Free vs always-available URL | **Conditional.** Free keeps a reachable URL that wakes after idle. Free cannot keep compute always warm. |
| 3 | Full month cost, backup, teardown | **Documented.** Ceiling still needs an owner number. |
| 4 | Independent credentials + migrate vs app URL | **Pass on design.** Neon documents the split. Execution must create a new DB and roles. |
| 5 | Staging access restriction default | **Pass on Pro.** Vercel Authentication on All Deployments is included. |

**Overall.** Primary path is ready to write into a Level 3 decision **after** the owner fills a monthly spend ceiling and chooses whether cold wake on Neon Free is acceptable. Hobby is out. Staging C is still unauthorized.

## 1. Vercel Hobby

**Vendor text (Fair Use Guidelines, read 2026-11-14).** "Hobby teams are restricted to non-commercial personal use only. All commercial usage of the platform requires either a Pro or Enterprise plan." Terms also allow Vercel to shut down Hobby deployments without notice.

**Judgment.** KnowTheShape is a product the owner may later charge for. That makes Hobby **uncertain**. Owner rule for this verification. If uncertain, do not adopt. **Hobby is rejected for staging.**

**Primary path uses Vercel Pro.** List price $20/month with $20 usage credit ([vercel.com/pricing](https://vercel.com/pricing)). Before first deploy, set Spend Management with **Pause production deployments**, and set the budget **below** the absolute ceiling because Vercel checks spend every few minutes ([Spend Management](https://vercel.com/docs/spend-management)).

## 2. Neon Free and always-available URL

Two different meanings of "always available":

| Meaning | Neon Free | Neon Launch |
|---|---|---|
| Public URL always resolves; first request after idle wakes the DB | Yes. Scale to zero after 5 minutes. Auto-wake on next query. Vendor says a few hundred ms ([scale to zero](https://neon.com/docs/introduction/scale-to-zero)). Free cannot disable this. | Same default. Paid plans can disable scale to zero. |
| Database compute never sleeps (always warm) | **No.** Fixed 5-minute suspend on Free. | Yes, if scale to zero is disabled. |

**Independent third-party cold-start numbers** (devops-daily free-tier benchmarks, cited as secondary, not Neon official): median wake about 570–593 ms, p95 about 1.0–1.6 s. Treat as **reported by others**, not measured by this project.

**For KnowTheShape sample staging.** A Discover page that is slow once after five quiet minutes is usually acceptable. A promise of "always warm" needs Neon Launch with scale to zero off.

**CU-hour trap on Free.** 100 CU-hours per project per month. Continuous 0.25 CU for a full month is about 183 CU-hours, which exceeds Free. So "always warm" is not free. Free is for intermittent use with wake.

**Recommendation under the owner stack.** Start verification planning on **Neon Free + Vercel Pro** if cold wake is accepted. If the Level 3 text requires always-warm DB, move Neon to **Launch** and disable scale to zero. Record `SELECT version()` after create. Prefer Postgres 18 in Singapore.

## 3. Monthly cost, backup, teardown

All figures are list prices read 2026-11-14. Tax excluded. No KnowTheShape traffic measurement.

### Primary. Neon + Vercel Pro

| Item | Free Neon + Pro Vercel | Always-warm Neon Launch + Pro Vercel |
|---|---|---|
| App host | $20/month platform fee, $20 usage credit | Same |
| Database | $0 if within Free allowances (1 GB storage, 100 CU-hours, 5 GB transfer) | Launch compute $0.106/CU-hour. Example. 0.25 CU always on ≈ 0.25 × 730 × 0.106 ≈ **$19/month** compute (estimate). Storage $0.35/GB-month. History (instant restore) $0.20/GB-month on paid |
| Expected band if quiet staging | **About $20/month** (Vercel only) | **About $40/month** list before overage (guess from list rates, not a bill) |
| Backup | Free. Instant restore history **6 hours**, capped at 1 GB of changes. One manual snapshot | Launch. History window up to **7 days** (default 1 day). Instant restore billed as history storage |
| Teardown | Delete Neon project. Delete or pause Vercel project. Disable Password Protection if enabled ($20/project/month extra). Remove spend budget last | Same, plus confirm Launch project deleted so CU-hours stop |
| Spend control | Vercel Spend Management with pause. Neon Free has no dollar ceiling. Caps are allowances | Neon Launch has spending notifications. Still set Vercel pause budget |

**Owner still must fill.** Monthly ceiling in USD. Suggested planning numbers for the decision text. Soft alert at $25. Hard pause intent at $30 if always-warm is off. Soft $45 / hard $50 if always-warm Neon Launch is on. These are **recommendations**, not measured bills.

### Fallback. Railway (app + Postgres, Singapore)

| Item | List fact |
|---|---|
| Plan | Hobby $5/month includes $5 usage. Pro $20/month includes $20 usage ([Railway plans](https://docs.railway.com/pricing/plans)) |
| Usage rates | RAM $10/GB-month. CPU $20/vCPU-month. Volume $0.15/GB-month. Egress $0.05/GB |
| Region | Southeast Asia Metal Singapore `asia-southeast1-eqsg3a` ([regions](https://docs.railway.com/deployments/regions)) |
| Postgres | Official template exists. Image tags include 16 and 17. A marketplace "PostgreSQL 18" deploy page also exists. **Pin major version at create** and record `SELECT version()`. Do not assume default matches D-027's 18.7 |
| Backup | Volume backups, manual or scheduled. Billed as incremental volume storage ([backups](https://docs.railway.com/volumes/backups)) |
| Teardown | Delete the project (services + volumes). Stopping a service alone can still bill volume storage. Set workspace hard usage limit (minimum $10) before start ([cost control](https://docs.railway.com/pricing/cost-control)). Hard limit stops **all** workspace workloads |
| Expected quiet month | Often near Hobby $5 if both services stay tiny. Two always-on services can exceed $5. **Guess**, not measured |

### Baseline. Render (cost comparison)

| Item | List fact |
|---|---|
| Postgres | Free expires in 30 days then 14-day grace then delete. Smallest **paid** Postgres **$6/month** (256 MB). Storage $0.30/GB ([pricing](https://render.com/pricing)) |
| Web service | Separate compute. Free web sleeps after idle. Paid web is extra. Full app+DB quiet month is often **well above $6** once a non-sleeping web tier is added. Exact web SKU not locked here |
| Region | Singapore available |
| Postgres version | New instances offer 13–18 |
| Backup | Paid only. Hobby workspace PITR 3 days. Pro+ 7 days. Free has no PITR. Deleting the DB deletes its backups ([postgresql-backups](https://render.com/docs/postgresql-backups)) |
| Teardown | Delete database and web service. Export `pg_dump` before delete if any data must be kept |
| Role in stack | **Comparison only.** Not the primary path. Shows a lower Postgres list floor ($6) than Vercel Pro ($20), but does not include a Pro-class protected Next host |

## 4. Credentials and connections

**Hard rules for any path.**

1. New database name. Prefer `knowtheshape_staging`.
2. New role and password. Do not reuse `knowtheshape_migrate_proof` or local `kn_test` proof credentials.
3. No publisher API keys in staging env.
4. Never log connection strings.

**Neon (primary) — vendor-documented split ([Drizzle guide](https://neon.com/docs/guides/drizzle)).**

| Secret | Use |
|---|---|
| `DATABASE_URL` | Pooled hostname contains `-pooler`. App runtime only. Matches serverless + `postgres` driver |
| `DATABASE_URL_UNPOOLED` | Direct hostname without `-pooler`. `drizzle-kit migrate` only |

Create a dedicated Neon role for the app if the console default role is also used for admin work. Prefer least privilege for the app role after migrate.

**Railway fallback.** Use Railway-generated Postgres URL for the app. Prefer a private network URL when app and DB are in the same Railway project. For migrations, use a direct public or private URL that is not a pooler if a pooler is enabled. Create a separate DB user when the template allows. Record both strings as distinct secrets.

**Render baseline.** Render provides internal and external connection strings. App on Render should use the internal string. Migrations from a laptop use the external string with IP allowlisting. Do not point either string at the local proof DB.

**Repo note.** Today `createDb()` reads a single `DATABASE_URL`. Staging runbooks must either set the pooled URL in the host for the app, and run migrate locally or in a one-off job with the unpooled URL, or add a small env split later. That code change is **not** authorized by this note.

## 5. Staging access restriction

**Default for primary path (required in any Level 3 text).**

- Vercel project. Deployment Protection method **Vercel Authentication**.
- Scope **All Deployments** (preview and production URLs of that project).
- Included on Pro at no extra Deployment Protection charge ([usage and pricing](https://vercel.com/docs/deployment-protection/usage-and-pricing)).
- Password Protection is optional and costs **$20/month per project** on Pro. Skip unless the owner wants password entry for non-Vercel users.

**Effect.** Visitors without project access see a Vercel login wall. Shareable links and automation bypass headers exist for controlled exceptions. Do not leave the staging catalog on a public URL by default while labels are sample and sources are suspended.

**Railway fallback.** Prefer Railway's private networking for DB. For the HTTP URL, use Railway's authentication / password gate if available on the plan in use at execution time, or put the service behind a separate gate. Exact Railway HTTP auth SKU was not fully priced in this pass. Treat "public by default" as a fail for staging until a gate is configured.

**Render baseline.** Use Render's access controls on the web service, or keep the URL unlisted only as a weak control (not sufficient alone).

## Binding text for a future Level 3 decision (DRAFT — NOT APPROVED)

```text
Owner Decision — Milestone C Staging (DRAFT — NOT APPROVED)

I authorize non-production staging of KnowTheShape web/ on:

Primary: Vercel Pro + Neon (Singapore), database knowtheshape_staging
Fallback if primary blocked: Railway Singapore (pin Postgres major version)
Render is cost baseline only, not the authorized host unless I say so.

Required:
1. Vercel Hobby is forbidden for this staging.
2. Neon: Free is allowed only if I accept scale-to-zero cold wake.
   Always-warm requires Neon Launch with scale to zero disabled.
3. Monthly spend ceiling: USD ____ .
   Vercel Spend Management pause ON before first deploy.
   Railway hard usage limit set before first deploy if fallback is used.
4. New DB and credentials. Forbidden: knowtheshape_migrate_proof and its roles.
   App uses pooled DATABASE_URL. Migrate uses unpooled DATABASE_URL_UNPOOLED.
5. Vercel Authentication on All Deployments (or equivalent gate on fallback).
6. Sample and O1-suspended labels only. No restore/publish.
7. No accounts, MCP, payments, proxy, or publisher credential custody.
8. No production promotion.
9. Experiment 1 remains 0/10 Deferred until I separately resume it.
10. This decision does not amend D-026 or D-027.

Teardown: delete Neon (or Railway) project and Vercel project when staging ends.
```

## Explicit non-actions

No cloud account was created. No card was charged. No database was provisioned. Staging C remains unauthorized. D-026 and D-027 are unchanged. Experiment 1 remains Deferred.

## Sources (read 2026-11-14)

- Neon scale to zero, plans, Drizzle connect, history window
- Vercel fair use, pricing, Spend Management, Deployment Protection
- Railway plans, regions, cost control, volume backups, Postgres docs
- Render pricing, free limits, Postgres backups
- Prior project note `docs/product/staging-host-options-2026-11-14.md`
