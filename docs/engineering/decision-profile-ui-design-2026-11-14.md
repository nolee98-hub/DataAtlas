# Decision profile UI — design pick (2026-11-14)

**Goal:** Discover → Source Detail shows accessClarity, docsClarity, licence, coverage, and evidence clearly.  
**Constraint:** Existing fields only. No accounts, MCP, share, invented URLs (D-011).

## Build vs buy

Custom presentation of existing `SourceRecord` fields. Do not embed RapidAPI or APIs.io.

## Arena

| Candidate | Shape | Status |
|---|---|---|
| A | Pure `decisionFields(source, surface, chips?) → DecisionField[]` | **Base** ([Design sketch A](2c35abf1-f3b2-4ca4-958c-9a69d249fb64)) |
| B | `DecisionProfilePanel` with five section shapes | Grafts below ([Design sketch B](91f53e7b-f85b-44ec-b139-92099a2a133c)) |

**Pick:** A. Smaller API. Reject B’s five-file panel (Laziness). Keep one mapper + existing row markup.

**Grafts from B into A:**

1. `href` only when trimmed value matches `http:` or `https:`. Never use `publisherAuthorityUrl` or `endpointSample` as docs/licence links.
2. Card compact shows all five concerns as text lines (access, docs clarity, licence unknown/notes, coverage, evidence date). Still **no** nested anchors. Licence on card is the uncertainty string, not a safety claim.
3. Evidence for curated prefers `evaluationCheckedAt` / ledger checked chip. Do not silently substitute sample `evalLastChecked` for a missing ledger date.
4. Do not paint illustrative access copy with `eval-ok`. Warn tone only for explicit Unknown / Licence unknown.
5. If detail shows Coverage in the decision box, remove the duplicate Coverage row from Access profile.
6. `knownFailure` has one home (decision evidence row). EvaluationPanel fallback may still show it until the decision box is live; do not show twice on the same page.

## Data shape

```ts
type DecisionFieldTone = "ok" | "warn" | "neutral";
type DecisionFieldSurface = "card" | "detail";

type DecisionField = {
  id: string;
  label: string;
  value: string;
  href?: string; // only when record already has a URL
  tone?: DecisionFieldTone;
};

type DecisionFieldChips = {
  appSuccess?: string;
  required?: string;
  format?: string;
  checked?: string;
};

function decisionFields(
  source: SourceRecord,
  surface: DecisionFieldSurface,
  chips?: DecisionFieldChips,
): DecisionField[];
```

## Empty rules (from A)

| Case | Value |
|---|---|
| Blank accessClarity / docsClarity / coverage / freshness evidence | `Unknown` (tone warn) |
| Blank docsUrl | value Unknown, **no href** |
| Licence notes and URL blank | `Licence unknown` (not open / not —) |
| Notes only | notes, no href |
| URL only | `Licence terms on publisher page` + href |
| Both | notes + href |
| knownFailure blank | **omit row** |
| Card | never emit href (nested link ban) |

## UI

- **Card:** how-to-start plus access clarity, docs clarity, licence, coverage, evidence (text only). Keep App success / Required / Format / Checked. No nested links.
- **Detail:** “Decide before you connect” owns access clarity, docs clarity, publisher docs, licence, coverage, freshness evidence, evidence date, known failure. Coverage is not repeated in Access profile. Known failure is not repeated in EvaluationPanel.
- **EvaluationPanel fallback:** dimension notes only (HTTP / application / format / params / freshness).

## Frontend plan

- Job: S1 builder decides shortlist membership.
- Keep current CSS (`.eval-strip`, `.detail-row`, eval-ok / eval-warn).
- Unknown is a word, not a blank.
- Sample labels stay page-level (`publicLabel` / notices). Do not strip `Illustrative:` from stored strings.
