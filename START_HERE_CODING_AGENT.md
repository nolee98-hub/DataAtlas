# Start KnowTheShape in Cursor / Codex / Claude Code

This repository is at the **proposal + prototype review** stage, not production build stage.

## 1. Open the project

Open this folder in your coding agent:

`universal-data-marketplace/`

Read `AGENTS.md`, then `docs/product/product-proposal.md`, `docs/product/decision-log.md`, and `docs/product/validation-plan.md`.

## 2. phuryn/product-engineering

The `product` discovery skills are already installed for Cursor in this repository (D-018): `.agents/skills/`. Do not install `app-stack` or `ai-shipping` until the owner is ready to build and ship.

## 2a. Install phuryn/product-engineering in another agent

The skill collection is maintained here:

https://github.com/phuryn/product-engineering

For Cursor and other agents that read Agent Skills, the repository README recommends:

```bash
npx skills add phuryn/product-engineering
```

Follow the installer and select the `product` skills for discovery. Select `app-stack` and `ai-shipping` when you are ready to build and ship the SaaS. The repository currently documents a Node.js 22.20+ requirement for the `npx skills` installer.

For Codex, follow the current repository README installation instructions:

```bash
codex plugin marketplace add phuryn/product-engineering
codex plugin add product@product-engineering
```

Then start a new Codex session and run:

```text
$product:start-here
```

For Claude Code, follow the repository README for the project-scoped installation commands, then run:

```text
/product:start-here
```

Always check the upstream README before installing; commands and supported versions can change.

## 3. What the agent should do now

Do not implement a backend yet. First help the owner review the interactive prototype at `prototype/index.html` against the proposal. Capture concrete feedback and update the single proposal file rather than writing a competing brief.

Once the owner accepts the direction, create an implementation plan that opens with:
- key assumptions and any disagreement with the proposal;
- first release scope and explicit non-goals;
- modules/files to change;
- data model and source-verification workflow;
- tests and acceptance criteria;
- security boundaries for URLs, OpenAPI imports and user credentials.

No production database, live API proxy, payment flow, or API credential storage without the owner's explicit go.
