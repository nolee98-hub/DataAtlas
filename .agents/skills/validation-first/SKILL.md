---
name: validation-first
description: Enforce a validation-first workflow for KnowTheShape when work is outside approved Phase 1 implementation, or when build-vs-buy routes to validation/interview/documentation work. Do not use this skill to block ordinary approved Phase 1 UI in web/.
---

# Validation-First Controlled Execution Skill (KnowTheShape)

## Purpose

Keep validation, interview, and documentation work inside safe bounds when the task is **not** ordinary approved Phase 1 implementation. This skill does **not** govern day-to-day UI/frontend engineering inside the approved `web/` app.

## When to Use

- The `build-vs-buy` skill classifies the request as **out of approval** and the useful next work is validation, interview, or documentation
- The user explicitly wants Experiment 1, interview, or proposal/validation documentation help
- The agent needs a reminder of constraints for work that must stay non-implementation (for example recruiting materials, score sheets, hypothesis notes)

## When Not to Use

- Ordinary Phase 1 UI, frontend features, copy, i18n, or tests inside `web/`
- Bug fixes and Access Evaluation / Connection Guidance work already covered by amended D-014
- Any task where build-vs-buy already said **implement**

For those cases, implement. Do not load this skill as a soft stop.

## Core Principles

1. **Scope**: This skill covers validation-stage and unapproved-scope work only. Approved Phase 1 development in `web/` proceeds under build-vs-buy and the autonomous-agent Level 1 rules.
2. **No unauthorized production expansion**: Do not add accounts, payments, API proxy, MCP runtime, live crawling, cloud deploy, or credential custody without Level 3 owner approval.
3. **Validation-related work**: Help with interview scripts, observation notes, proposal updates, or marking sample data as illustrative.
4. **All suggestions are hypotheses** until accepted in the decision log. Do not silently promote recommendations into decisions.
5. **Experiment 1** remains deferred (D-024) unless the owner resumes it. It is not a prerequisite for approved Phase 1 UI work.

## Allowed Activities

- Review or lightly update an existing HTML prototype (annotation only) when that is the requested surface
- Organize Experiment 1 interview questions or record templates
- Update proposal or validation documents based on user feedback
- Record new hypotheses or constraints for owner review
- Draft comparable field templates (clearly marked as illustrative)

## Prohibited Activities

- Using this skill to block or defer approved Phase 1 UI implementation in `web/`
- Adding real API key management, proxy calling, or credential custody
- Claiming any data is live, verified, or official without evidence
- Starting accounts, MCP runtime, payments, proxy, deploy/cloud, or source publish/ingest without owner approval

## Workflow

1. Confirm why this is validation or unapproved-scope work (not ordinary `web/` UI).
2. Restate relevant constraints (BYOK, no resale/proxy, D-015 depth still open, D-028 publish/deploy deferred).
3. Perform only allowed work for that request.
4. After completion, state clearly that this was validation/documentation work. If the user’s real ask was approved UI, stop using this skill and implement under Phase 1 rules.

## Output Requirements

- Clearly mark all sample data as **illustrative**
- If making suggestions, label them as “to be validated” or “recommendation”
- Do not imply that Phase 1 frontend work is blocked
- After finishing, recommend returning to `build-vs-buy` for implementation asks, or waiting for the user’s next instruction
