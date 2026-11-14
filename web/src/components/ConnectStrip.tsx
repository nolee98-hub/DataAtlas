import type { ConnectStripModel } from "@/lib/connect-strip";

function displayValue(value: string | null): { text: string; warn: boolean } {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return { text: "Unknown", warn: true };
  if (trimmed.toLowerCase() === "unknown") return { text: trimmed, warn: true };
  return { text: trimmed, warn: false };
}

function Field({ label, value }: { label: string; value: string | null }) {
  const shown = displayValue(value);
  return (
    <div className="detail-row">
      <span>{label}</span>
      <b className={shown.warn ? "eval-warn" : undefined}>{shown.text}</b>
    </div>
  );
}

export function ConnectStrip({ model }: { model: ConnectStripModel }) {
  const queryString =
    model.exampleUrl &&
    model.baseUrl &&
    model.exampleUrl.startsWith(model.baseUrl)
      ? model.exampleUrl.slice(model.baseUrl.length)
      : "";
  const hasExample = Boolean(model.exampleUrl && model.baseUrl);

  return (
    <div className="detail-box connect-strip">
      <h4>Start a request</h4>
      {hasExample ? (
        <div className="code connect-request">
          <div className="connect-line">
            {model.method ? (
              <span className="connect-method">{model.method} </span>
            ) : null}
            <span className="connect-base">{model.baseUrl}</span>
          </div>
          {queryString ? (
            <div className="connect-query">{queryString}</div>
          ) : null}
        </div>
      ) : (
        <>
          {model.method ? (
            <div className="detail-row">
              <span>Method</span>
              <b>{model.method}</b>
            </div>
          ) : null}
          <Field label="Example request" value={null} />
        </>
      )}
      {model.queryParams.map((param, index) => (
        <div
          className="detail-row"
          data-connect-param={param.name}
          key={`${param.name}-${index}`}
        >
          <span>{param.name}</span>
          <b>
            {param.value}
            {param.required === true ? " required" : ""}
          </b>
        </div>
      ))}
      <Field label="Authentication" value={model.auth} />
      <Field label="Format" value={model.format} />
      <Field label="Coverage" value={model.coverage} />
      <Field label="Freshness" value={model.freshnessLabel} />
      {model.freshnessEvidence ? (
        <Field label="Freshness evidence" value={model.freshnessEvidence} />
      ) : null}
    </div>
  );
}
