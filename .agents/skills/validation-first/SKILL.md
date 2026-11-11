---
name: validation-first
description: Enforce a validation-first workflow for KnowTheShape. Use when build-vs-buy recommends custom implementation, or when the user wants to develop a feature while the project is still in the validation stage. Ensures only interview observation, prototype annotation, or documentation updates — no production development.
---

# Validation-First Controlled Execution Skill (KnowTheShape)

## Purpose
Ensure that no production-level development begins before core assumptions are validated through Experiment 1. All work must stay at the validation, observation, or documentation level.

## When to Use
- The `build-vs-buy` skill recommends loading this skill
- The user wants to develop a feature but KnowTheShape is still in the validation-first stage
- The agent needs to be reminded of constraints such as “do not scaffold backend” or “no live services”

## Core Principles
1. **No production development**: Do not scaffold Next.js, PostgreSQL, auth, payments, API proxy, or live crawling.
2. **Validation-related work only**: Help with interview scripts, observation notes, proposal updates, or marking prototype data as illustrative.
3. **Automation tendency is allowed**: Design can consider machine-readable and agent-friendly approaches (D-015), but do not implement them early.
4. **All suggestions are hypotheses**: Do not treat suggestions as accepted decisions. Phase 1 remains unapproved.

## Allowed Activities
- Review or lightly update an existing HTML prototype (annotation only)
- Organize Experiment 1 interview questions or record templates
- Update a single proposal file based on user feedback
- Record new hypotheses or constraints in the decision log
- Draft comparable field templates (clearly marked as illustrative)

## Prohibited Activities
- Creating a new backend project structure
- Adding real API key management or proxy calling
- Claiming any data is live, verified, or official
- Starting Phase 1 development (unless explicitly approved after Experiment 1 review)

## Workflow
1. Confirm the current stage (validation-first, Phase 1 not approved).
2. Restate relevant constraints (BYOK, no resale/proxy, D-015, H07 untested).
3. Perform only allowed work.
4. After completion, explicitly state that this is validation-stage work and development has not started.

## Output Requirements
- Clearly mark all sample data as **illustrative**
- If making suggestions, label them as “to be validated”
- After finishing, recommend returning to `build-vs-buy` or stopping and waiting for the user’s next instruction
