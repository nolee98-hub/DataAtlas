# Owner decision — defer Staging C (2026-11-14)

**ID:** D-028  
**Status:** Owner decision. Recorded from the chat choice “正式採用 Option 1”.  
**Does not authorize** cloud accounts, Vercel, Neon, Railway, Render, deploy, restore/publish, or Experiment 1.

## Decision

Staging C (non-production hosted app plus managed Postgres) is **deferred** until the owner separately starts formal publication.

Until that resume:

- The working surface stays local `web/`.
- Do not create a Vercel project, including on a Hobby team.
- Do not provision Neon, Railway, or Render.
- Do not treat the Buy research as permission to deploy.

## What stays on the record, and what it is not

The Buy preference remains research, not an execution order. When publication later resumes, the recorded stack is still Neon + Vercel Pro first, Railway as fallback, Render as the cost baseline, and Vercel Hobby rejected. Spend ceiling and Neon Free cold-wake versus Launch always-warm were still open when this deferral was adopted. Those choices wait until resume.

## Unchanged

- D-026 Increment 4 ACCEPTED. Not amended.
- D-027 local migrate PASS on `knowtheshape_migrate_proof`. Not amended. That database stays a proof database.
- D-024 Experiment 1 remains **0/10 Deferred**. This deferral does not resume interviews.
- Five HK curated sources stay under O1 Shape B suspension.

## Reopen

The owner says formal publication has started, or explicitly resumes Staging C.
