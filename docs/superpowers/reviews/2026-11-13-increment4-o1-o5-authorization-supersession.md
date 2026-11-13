# O1–O5 Authorization Supersession Note

**Date recorded:** 2026-11-13  
**Purpose:** Audit-friendly chronology. Does **not** change O1–O5 product policy.

## Immutable historical snapshot

The owner decision record
[`2026-11-13-increment4-owner-decisions-o1-o5.md`](./2026-11-13-increment4-owner-decisions-o1-o5.md)
remains the historical snapshot of **O1–O5 policy approval** with
**Implementation Authorization: NOT GRANTED** as written in that file.

That wording must not be rewritten. It correctly described the boundary at the
moment policy was approved.

## Later owner-recorded implementation authorizations

Separate Cursor Execution Authorizations (owner-recorded in this project chat;
artifacts are the completion/review records below, not a rewrite of O1–O5)
authorized implementation work after that snapshot:

1. **F13–F18 remediation** — owner-authorized implementation of remediation for
   findings F13–F18 under approved O1–O5 choices. Evidence:
   [`2026-11-13-increment4-remediation-completion.md`](./2026-11-13-increment4-remediation-completion.md).
2. **Final Acceptance Hardening** — owner-authorized implementation of exactly
   three Important findings (publish-time digest integrity, adversarial tests,
   documentation sync). Evidence:
   [`2026-11-13-increment4-final-acceptance-hardening-completion.md`](./2026-11-13-increment4-final-acceptance-hardening-completion.md).
3. **Final Acceptance Conditions Closure (this authorization)** — owner-authorized
   minimal implementation of: (A) sealed-observation secret rejection before
   persistence; (B) PostgreSQL status documentation correction; (C) this
   supersession note. Stage 1 assessment was read-only; Stage 2 implements only
   those three items.

Exact wall-clock timestamps of each chat authorization are not re-derived here;
they are **owner-recorded authorizations** issued after the O1–O5 snapshot.

## What these authorizations are not

None of the authorizations above (remediation, hardening, conditions closure) grants:

- **Final Acceptance** by themselves (acceptance is a separate owner decision).
- **Production deployment**.
- **Production database** mutation.
- Publisher **restore / publish** of the five HK curated sources.
- Accounts, MCP runtime, payments, proxy, or credential custody.

## Current Final Acceptance status

**Superseded for current status (2026-11-13):** Owner Decision **D-026** accepts Increment 4 with documented residuals. Record: [`../../product/increment4-final-acceptance-2026-11-13.md`](../../product/increment4-final-acceptance-2026-11-13.md). That acceptance supersedes the prior independent-review disposition of **PASS WITH CONDITIONS** for Increment 4 only. It still does **not** authorize production deploy, production database mutation, or publisher restore/publish.

## Experiment 1

**Confirmed unchanged: Experiment 1 remains 0/10 Deferred (D-024).**  
Engineering progress is not demand validation.
