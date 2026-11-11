# High-compatibility solutions and standards

**Date:** 2026-11-07  
**Status:** Owner research synthesis for the validation stage. Not a build plan. Not a coverage audit.  
**Source:** Owner note `high-compatibility-solutions-and-standards-2026-11-07`.

Prefer existing standards and tools. Do not start a custom catalog crawler, scoring engine, proxy, or Next.js backend (D-014, D-008, D-010).

## Options named by the owner

| Option | Type | Named standard | Suggested use now | Kind of claim |
|---|---|---|---|---|
| APIs.io | OSS network + API + MCP | APIs.json, RFC 9727 | Watch; optional illustrative samples with source labels | Owner synthesis. Regional depth still unverified. |
| APIs.guru openapi-directory | OSS | OpenAPI | Illustrative specs only, labelled | Owner synthesis |
| API Commons | OSS | APIs.json-related blocks | Borrow auth / plan / rate-limit **field ideas** | Owner synthesis |
| Spectral / Vacuum | Library / CLI | OpenAPI | Possible later doc-quality signal | Not run in this pass |
| rate-my-openapi | Tool | OpenAPI | Reference for score dimensions only | Not run in this pass |
| public-apis (GitHub) | OSS list | — | Pointer list only | Not a verified KnowTheShape catalog |

## Standards to prefer over a custom schema

APIs.json, OpenAPI, RFC 9727 (API catalog link relation), Arazzo (optional workflows), Spectral rulesets, JSON-LD / schema.org. Use them as references. Do not invent a private comparison schema in the validation stage.

## What this does not approve

- Copying live provider records into the prototype without labelling them illustrative and citing the source.  
- Treating “global catalogs are thin in Asia” as measured fact.  
- Building MCP, lint pipelines, or a database because these tools exist.

## Experiment 1 add-on (question only)

Ask whether the participant already used APIs.io, the Postman API Network, or APIs.guru, and what those tools did not answer. Record the answer. Do not change the success bars.
