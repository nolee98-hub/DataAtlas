# Developer pain points — docs and auth (research synthesis)

**Date:** 2026-11-07  
**Status:** Research synthesis for Experiment 1. **Not** interview results.  
**Source:** Owner-supplied note `pain-points-docs-auth-2026-11-07`.

## Core framing

Developers may not primarily lack APIs. They may struggle to **evaluate** which API is suitable before committing time. Two friction areas called out:

- Documentation quality (outdated examples, poor navigation, missing error/auth detail)
- Authentication flows (inconsistent OAuth, token lifecycle, high onboarding friction)

These map to KnowTheShape comparison dimensions, especially **Access** and documentation usability. They **strengthen the case for testing** Access clarity in Experiment 1. They do **not** prove H01/H02 and do **not** approve Phase 1.

## Documentation pains (hypothesis table)

| Pain | Typical manifestation | Stated impact | Stated frequency |
|---|---|---|---|
| Outdated examples | Samples that no longer work | Wasted debugging | High |
| Poor navigation | Hard to find auth, errors, rate limits | Longer time-to-first-call | High |
| Missing error reference | No clear error codes | Trial-and-error | High |
| Weak auth walkthrough | Auth steps scattered | Blocks evaluation | Very high |
| Spec / docs drift | OpenAPI ≠ runtime | Late surprises | Medium–high |

## Auth flow pains (hypothesis table)

| Pain | Typical manifestation | Stated impact | Stated frequency |
|---|---|---|---|
| OAuth inconsistency | Different grants, non-standard extensions | Long integration | Very high |
| Token lifecycle | Varying expiry, refresh, silent failures | Production breakage | Very high |
| Unclear auth docs | Grant, PKCE, token params underspecified | Trial-and-error | High |
| Onboarding friction | App registration, review, hard-to-find keys | Slow first success | High |
| Agent multi-key load | Many tokens; dynamic registration | Hard for agent builders (H07) | Rising (claimed) |
| Rate limit / error confusion | e.g. 403 for permission and quota | Hard retries | Medium–high |

## Mapping to hypotheses

| Hypothesis | How this note relates | Status |
|---|---|---|
| H02 — Access / coverage / freshness comparison helps | Supports testing **Access** and docs usability fields | Untested |
| Existing tools are insufficient for decision comparison | Partial, agent inference only | Untested |
| H07 / D-015 — agent-friendly fields help | Emerging claim for multi-service auth | Untested |
| BYOK preferred | Compatible with D-008 / D-010 | Decision already set |

## What not to invent from this note

- No session counts, abandonment rates, or Asia-specific stats.  
- Frequency labels (“High”, “Very High”) are synthesis tags, not measured rates.  
- Meta app-review and similar examples are illustrations, not KnowTheShape catalog claims.
