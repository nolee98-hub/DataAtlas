import type { Messages } from "@/i18n/messages";
import type { ConnectStripModel } from "@/lib/connect-strip";

type ConnectLabels = Messages["detail"];

function displayValue(
  value: string | null,
  unknownLabel: string,
): { text: string; warn: boolean } {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return { text: unknownLabel, warn: true };
  if (trimmed.toLowerCase() === "unknown") return { text: trimmed, warn: true };
  return { text: trimmed, warn: false };
}

function Field({
  label,
  value,
  unknownLabel,
}: {
  label: string;
  value: string | null;
  unknownLabel: string;
}) {
  const shown = displayValue(value, unknownLabel);
  return (
    <div className="detail-row">
      <span>{label}</span>
      <b className={shown.warn ? "eval-warn" : undefined}>{shown.text}</b>
    </div>
  );
}

export function ConnectStrip({
  model,
  labels,
}: {
  model: ConnectStripModel;
  labels: ConnectLabels;
}) {
  const queryString =
    model.exampleUrl &&
    model.baseUrl &&
    model.exampleUrl.startsWith(model.baseUrl)
      ? model.exampleUrl.slice(model.baseUrl.length)
      : "";
  const hasExample = Boolean(model.exampleUrl && model.baseUrl);

  return (
    <div className="detail-box connect-strip">
      <h4>{labels.startRequest}</h4>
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
              <span>{labels.method}</span>
              <b>{model.method}</b>
            </div>
          ) : null}
          <Field label={labels.exampleRequest} value={null} unknownLabel={labels.unknown} />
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
            {param.required === true ? labels.requiredSuffix : ""}
          </b>
        </div>
      ))}
      <Field label={labels.authentication} value={model.auth} unknownLabel={labels.unknown} />
      <Field label={labels.format} value={model.format} unknownLabel={labels.unknown} />
      <Field label={labels.coverage} value={model.coverage} unknownLabel={labels.unknown} />
      <Field label={labels.freshness} value={model.freshnessLabel} unknownLabel={labels.unknown} />
      {model.freshnessEvidence ? (
        <Field
          label={labels.freshnessEvidence}
          value={model.freshnessEvidence}
          unknownLabel={labels.unknown}
        />
      ) : null}
    </div>
  );
}
