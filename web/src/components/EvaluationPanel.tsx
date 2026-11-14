import { evaluationSectionTitle } from "@/lib/decision-profile";
import type { StoredEvaluationRun } from "@/lib/evaluation-repository";

const DIM_LABELS: Record<string, string> = {
  http: "HTTP transport",
  application: "Application success",
  format: "Response format",
  authentication: "Authentication",
  requiredParams: "Required parameters",
  coverage: "Coverage",
  freshness: "Freshness",
};

function statusClass(status: string) {
  if (status === "PASS") return "eval-ok";
  if (status === "FAIL" || status === "PARTIAL") return "eval-warn";
  return "";
}

export function EvaluationPanel({
  runs,
  fallbackNotes,
}: {
  runs: StoredEvaluationRun[];
  fallbackNotes?: {
    evalHttpNote: string;
    evalAppSuccess: string;
    evalFormatCheck: string;
    evalRequiredParams: string;
    evalFreshnessEvidence: string;
  };
}) {
  const latest = runs[runs.length - 1];

  if (!latest) {
    return (
      <div className="detail-box">
        <h4>Access Evaluation · no evidence run</h4>
        <p style={{ fontSize: 12, margin: 0 }}>
          No evaluation_runs row yet. Statuses remain NOT_TESTED until evidence
          is recorded. Catalog copy below is illustrative only. Known failure and
          evidence dates live in Decide before you connect.
        </p>
        {fallbackNotes ? (
          <div style={{ marginTop: 10 }}>
            <div className="detail-row">
              <span>HTTP note</span>
              <b>{fallbackNotes.evalHttpNote}</b>
            </div>
            <div className="detail-row">
              <span>Application</span>
              <b>{fallbackNotes.evalAppSuccess}</b>
            </div>
            <div className="detail-row">
              <span>Format</span>
              <b>{fallbackNotes.evalFormatCheck}</b>
            </div>
            <div className="detail-row">
              <span>Required params</span>
              <b>{fallbackNotes.evalRequiredParams}</b>
            </div>
            <div className="detail-row">
              <span>Freshness</span>
              <b>{fallbackNotes.evalFreshnessEvidence}</b>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  const { result, explanation, comparedToPrevious, recordKind } = latest;

  return (
    <>
      <div className="detail-box">
        <h4>{evaluationSectionTitle(recordKind)}</h4>
        <div className="meta" style={{ marginBottom: 10 }}>
          <span className="sample-tag">{recordKind} evidence</span>
          <span className="tag">Rule {result.ruleVersion}</span>
          <span className={`tag ${result.overallStatus === "PASS" ? "green" : "gold"}`}>
            Overall {result.overallStatus}
          </span>
        </div>
        <div className="detail-row">
          <span>What was tested</span>
          <b>{explanation.whatWasTested.join(" · ") || "Nothing scored yet"}</b>
        </div>
        <div className="detail-row">
          <span>Target</span>
          <b>
            {result.httpMethod} {result.targetUrl}
          </b>
        </div>
        <div className="detail-row">
          <span>Evaluated at</span>
          <b>{result.evaluatedAt}</b>
        </div>
        <div className="detail-row">
          <span>Response summary</span>
          <b>{result.responseSummary}</b>
        </div>
        <div className="detail-row">
          <span>Params (sanitized)</span>
          <b>{JSON.stringify(result.requestParamsSanitized)}</b>
        </div>

        {Object.entries(result.dimensions).map(([key, dim]) => (
          <div className="detail-row" key={key}>
            <span>{DIM_LABELS[key] ?? key}</span>
            <b className={statusClass(dim.status)}>
              {dim.status} — {dim.observed}
            </b>
          </div>
        ))}
      </div>

      <div className="detail-box">
        <h4>Why this status</h4>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12 }}>
          {explanation.whyStatus.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {explanation.unknownOrUntested.length > 0 ? (
          <>
            <h4 style={{ marginTop: 14 }}>Unknown or untested</h4>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12 }}>
              {explanation.unknownOrUntested.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        ) : null}
      </div>

      {runs.length > 1 ? (
        <div className="detail-box">
          <h4>Reproducibility · prior runs</h4>
          <p style={{ fontSize: 12, margin: "0 0 8px" }}>
            {runs.length} evidence runs stored for this source
            {recordKind === "sample" ? " (sample-labelled)" : ""}. Comparisons
            only apply when rule version and probe conditions match.
          </p>
          {comparedToPrevious ? (
            comparedToPrevious.comparable ? (
              comparedToPrevious.changes.length === 0 ? (
                <p style={{ fontSize: 12, margin: 0 }}>
                  Latest run matches the previous run on all dimensions.
                </p>
              ) : (
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12 }}>
                  {comparedToPrevious.changes.map((c) => (
                    <li key={`${c.dimension}-${c.from}-${c.to}`}>
                      {c.dimension}: {c.from} → {c.to}
                    </li>
                  ))}
                </ul>
              )
            ) : (
              <p style={{ fontSize: 12, margin: 0 }}>{comparedToPrevious.reason}</p>
            )
          ) : null}
        </div>
      ) : null}
    </>
  );
}
