# Growth loops — KnowTheShape

**Date:** 2026-11-14  
**Status:** Recommendation. Not an owner decision. Does not authorize accounts, referrals with rewards, publication, or Experiment 1 recruitment.  
**Inputs:** D-007, D-008, D-010, D-014, D-024, D-028; [market-segments.md](./market-segments.md); [competitor-analysis.md](./competitor-analysis.md).  
**Loop coefficient:** every input below is **unmeasured**. No growth projection.

## Product value (what a loop would carry)

| Item | Current product |
|---|---|
| Who | S1 Asia-data independent builder (R-004 recommendation). S2/S3 are later. |
| Primary action | Describe a need in plain language and get up to five candidates with access evaluation and thin connection guidance. |
| Value created | A shortlist the builder can act on without KnowTheShape holding keys or proxying calls. |
| Network effect today | None. One person's search does not improve the next person's result. |
| Friction | Catalog is local-only (D-028). No accounts. No public URL. No clipboard share of a shortlist in `web/` (search UI copy is labels, not a share action). |

A loop cannot compound while the only surface is a local app and Experiment 1 is still **0/10 deferred**.

## Ranked fit

| Rank | Loop | Fit | Why |
|---|---|---|---|
| 1 | Usage | Best natural fit, not operable yet | The shortlist is an artifact another builder can reuse. |
| 2 | Viral | Weak | A source shortlist is usually a private note, not a public post. |
| 3 | User-generated | Later, supply-side | Needs providers and a critical mass. Self-asserted "verified" conflicts with D-011. |
| 4 | Collaboration | Poor now | Needs invites and identity. Accounts are outside this approval. S1 is often one person. |
| 5 | Referral | Do not build | Needs a reward and an identity. Payments are blocked (D-010). No unit economics exist to fund a bonus. |

### 1. Usage loop (primary candidate)

- **Who acts:** an S1 builder who just got a shortlist.
- **What the action produces:** a pasteable shortlist (later, a public permalink) dropped into Slack, a GitHub issue, or a chat with another builder.
- **How the next user arrives:** the recipient opens it, sees sources they did not have to hunt, and runs their own need.
- **Step most likely to break — test this:** the builder does not forward the shortlist. If nothing is sent, there is no loop. Second break, also untested: the recipient reads it and never starts their own search.

### 2. Viral loop

- **Who acts:** the same builder.
- **What it produces:** a public post (blog, X, dev forum) whose content is the comparison.
- **How the next user arrives:** a stranger clicks through.
- **Step most likely to break — test this:** builders do not publish API shortlists. Treat private forwarding (usage) and public posting (viral) as separate observations. Do not assume one implies the other.

### 3. User-generated loop

- **Who acts:** a later user or an S4 provider.
- **What it produces:** a new or corrected source profile others discover.
- **How the next user arrives:** search hits that profile.
- **Step most likely to break — test this:** listings are thin or over-claim status. D-011 already forbids invented verification. Do not open UGC until evidence rules exist. Not a Phase 1 loop.

### 4. Collaboration loop

- **Who acts:** a builder inviting a teammate into a shared shortlist.
- **What it produces:** a second seat inside the product.
- **How the next user arrives:** the invite itself.
- **Step most likely to break — test this:** there is no account to invite into, and many S1 jobs are solo. Building this requires a Level 3 approval for accounts. Do not schedule it inside the current approval.

### 5. Referral loop

- **Who acts:** a user sending a rewarded invite.
- **What it produces:** a signup tied to a bonus.
- **How the next user arrives:** the incentive, not the shortlist.
- **Step most likely to break — test this:** there is nothing honest to pay with. A referral bonus needs payments or stored credit, both outside D-010 and the Phase 1 approval. An unpaid "tell a friend" prompt is the usage loop with extra friction. Do not add it.

## Coefficient (formula only)

```
K = (shortlists forwarded per successful search)
  × (recipients who open)
  × (openers who run their own search)
```

All three factors: **no source found**. K is not estimated.

**Hypothesis, not a forecast:** a utility catalog usually has K below 1, so this loop assists distribution and does not replace a first channel (direct outreach when Experiment 1 resumes, content, communities). Confirm or kill that hypothesis only with observed forwards.

## What to build, and what not to

**Now:** do not add invites, rewards, accounts, or a public share URL. D-028 keeps the app local. A growth feature with no audience is scope creep.

**Smallest later mechanic, after two gates:**

1. Experiment 1 (only if the owner resumes it) records whether the participant would send the shortlist, to whom, and whether they actually send it in the session.
2. Formal publication (owner starts it; D-028 lifts) so a link can resolve for someone who is not on the founder's machine.

Only if forwards are observed: a permalink that reproduces the same shortlist, with sample and evidence labels intact (D-011). Copy-to-clipboard of that page is the share action. No reward.

## 30 / 60 / 90

Dates assume the owner does **not** resume Experiment 1 or publication in this window. If they do, the test in the usage loop replaces the waiting.

| Window | Work | Success signal |
|---|---|---|
| Days 1–30 | Keep this note. Do not implement a loop. Do not recruit. | No new growth surface shipped. |
| Days 31–60 | If the owner resumes Experiment 1, add one observation: was the shortlist forwarded, and to whom? Do not change the 6/10, 5/10, 4/10 bars. | A count of real forwards out of completed sessions. Zero forwards kills this loop as the primary bet. |
| Days 61–90 | If forwards happened and the owner starts publication, ship the permalink. If forwards did not happen, do not build sharing. | A public shortlist URL that a second person can open, or an explicit decision that the loop failed the test. |

## Secondary loops, later

| When | Loop | Condition |
|---|---|---|
| After observed private forwards + publication | Usage permalink | The break step already passed |
| After public pages exist | Viral | Only if someone posts without being asked |
| After a supply motion (not Phase 1) | User-generated provider corrections | Evidence rules written first |
| Not scheduled | Collaboration, referral | Need accounts or payments the current approval excludes |

## Metrics (when a loop exists)

Measure weekly only after a public shortlist URL exists. Until then these are names, not a dashboard.

| Metric | Meaning |
|---|---|
| Forward rate | Successful searches that produce at least one send |
| Recipient open rate | Sends that are opened |
| Recipient search rate | Opens that start a new need |
| K | Product of the three |
| Time per cycle | Search → send → recipient search |

Paid acquisition is not a substitute plan in this note. The first channel when research resumes remains owner-run interviews, not ads.
