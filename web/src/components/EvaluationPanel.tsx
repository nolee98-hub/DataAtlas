import { fill, type Messages } from "@/i18n/messages";
import type { StoredEvaluationRun } from "@/lib/evaluation-repository";

type DetailLabels = Messages["detail"];

const DIM_LABELS: Record<string, keyof DetailLabels> = {
  http: "dimHttp",
  application: "dimApplication",
  format: "dimFormat",
  authentication: "dimAuthentication",
  requiredParams: "dimRequiredParams",
  coverage: "dimCoverage",
  freshness: "dimFreshness",
};

function statusClass(status: string) {
  if (status === "PASS") return "eval-ok";
  if (status === "FAIL" || status === "PARTIAL") return "eval-warn";
  return "";
}

export function EvaluationPanel({
  runs,
  fallbackNotes,
  labels,
}: {
  runs: StoredEvaluationRun[];
  labels: DetailLabels;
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
        <h4>{labels.evaluationNoneTitle}</h4>
        <p style={{ fontSize: 12, margin: 0 }}>{labels.evaluationNoneBody}</p>
        {fallbackNotes ? (
          <div style={{ marginTop: 10 }}>
            <div className="detail-row">
              <span>{labels.httpNote}</span>
              <b>{fallbackNotes.evalHttpNote}</b>
            </div>
            <div className="detail-row">
              <span>{labels.application}</span>
              <b>{fallbackNotes.evalAppSuccess}</b>
            </div>
            <div className="detail-row">
              <span>{labels.format}</span>
              <b>{fallbackNotes.evalFormatCheck}</b>
            </div>
            <div className="detail-row">
              <span>{labels.requiredParams}</span>
              <b>{fallbackNotes.evalRequiredParams}</b>
            </div>
            <div className="detail-row">
              <span>{labels.freshness}</span>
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
        <h4>
          {recordKind === "sample"
            ? labels.evaluationSampleTitle
            : labels.evaluationRecordedTitle}
        </h4>
        <div className="meta" style={{ marginBottom: 10 }}>
          <span className="sample-tag">
            {recordKind === "sample"
              ? labels.sampleEvidence
              : labels.curatedEvidence}
          </span>
          <span className="tag">{fill(labels.rule, { version: result.ruleVersion })}</span>
          <span className={`tag ${result.overallStatus === "PASS" ? "green" : "gold"}`}>
            {fill(labels.overall, { status: result.overallStatus })}
          </span>
        </div>
        <div className="detail-row">
          <span>{labels.whatWasTested}</span>
          <b>{explanation.whatWasTested.join(" · ") || labels.nothingScored}</b>
        </div>
        <div className="detail-row">
          <span>{labels.target}</span>
          <b>
            {result.httpMethod} {result.targetUrl}
          </b>
        </div>
        <div className="detail-row">
          <span>{labels.evaluatedAt}</span>
          <b>{result.evaluatedAt}</b>
        </div>
        <div className="detail-row">
          <span>{labels.responseSummary}</span>
          <b>{result.responseSummary}</b>
        </div>
        <div className="detail-row">
          <span>{labels.paramsSanitized}</span>
          <b>{JSON.stringify(result.requestParamsSanitized)}</b>
        </div>

        {Object.entries(result.dimensions).map(([key, dim]) => {
          const labelKey = DIM_LABELS[key];
          return (
            <div className="detail-row" key={key}>
              <span>{labelKey ? labels[labelKey] : key}</span>
              <b className={statusClass(dim.status)}>
                {dim.status} — {dim.observed}
              </b>
            </div>
          );
        })}
      </div>

      <div className="detail-box">
        <h4>{labels.whyStatus}</h4>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12 }}>
          {explanation.whyStatus.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {explanation.unknownOrUntested.length > 0 ? (
          <>
            <h4 style={{ marginTop: 14 }}>{labels.unknownOrUntested}</h4>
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
          <h4>{labels.reproducibility}</h4>
          <p style={{ fontSize: 12, margin: "0 0 8px" }}>
            {fill(
              recordKind === "sample" ? labels.priorRunsSample : labels.priorRuns,
              { n: runs.length },
            )}
          </p>
          {comparedToPrevious ? (
            comparedToPrevious.comparable ? (
              comparedToPrevious.changes.length === 0 ? (
                <p style={{ fontSize: 12, margin: 0 }}>{labels.runsMatch}</p>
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
