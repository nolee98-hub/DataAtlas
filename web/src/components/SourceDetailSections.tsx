import type { ComponentProps } from "react";
import { ApiStarter } from "@/components/ApiStarter";
import { ConnectStrip } from "@/components/ConnectStrip";
import { EvaluationPanel } from "@/components/EvaluationPanel";
import { VerificationPanel } from "@/components/VerificationPanel";
import { fieldLabel } from "@/i18n/field-label";
import type { Messages } from "@/i18n/messages";
import { isVerificationSuspended } from "@/lib/catalog";
import { buildConnectStrip } from "@/lib/connect-strip";
import {
  decisionFields,
  type DecisionField,
} from "@/lib/decision-profile";
import type { StoredEvaluationRun } from "@/lib/evaluation-repository";
import type { CatalogSourceView } from "@/lib/types";

function toneClass(tone: DecisionField["tone"]) {
  if (tone === "warn") return "eval-warn";
  if (tone === "ok") return "eval-ok";
  return undefined;
}

export function SourceDetailSections({
  source,
  checks,
  evaluationRuns,
  messages,
}: {
  source: CatalogSourceView;
  checks: ComponentProps<typeof VerificationPanel>["checks"];
  evaluationRuns: StoredEvaluationRun[];
  messages: Messages;
}) {
  const isSample = source.recordKind === "sample";
  const suspended = isVerificationSuspended(source);
  const labels = messages.detail;
  const connectModel = buildConnectStrip(source);

  return (
    <>
      {isSample ? (
        <div className="notice">{labels.noticeSample}</div>
      ) : suspended ? (
        <div className="notice">{labels.noticeSuspended}</div>
      ) : (
        <div className="notice">{labels.noticeCurated}</div>
      )}

      <ConnectStrip model={connectModel} labels={labels} />
      <ApiStarter model={connectModel} labels={labels} />

      <div className="detail-box decide-box">
        <h4>{labels.decideTitle}</h4>
        {decisionFields(source, "detail").map((field) => (
          <div className="detail-row" key={field.id}>
            <span>{fieldLabel(messages, field.id)}</span>
            <b className={toneClass(field.tone)}>
              {field.href ? (
                <a href={field.href} target="_blank" rel="noopener">
                  {field.value}
                </a>
              ) : (
                field.value
              )}
            </b>
          </div>
        ))}
      </div>

      {!isSample && (
        <VerificationPanel
          trustStatus={source.trustStatus}
          checks={checks}
          verificationSuspended={suspended}
          labels={labels}
        />
      )}

      <div className="detail-box">
        <h4>{labels.connectionGuidance}</h4>
        <p style={{ fontSize: 12, margin: "0 0 8px" }}>{source.use}</p>
        <p style={{ fontSize: 12, margin: "0 0 8px" }}>{source.howToStart}</p>
        <p style={{ fontSize: 12, margin: 0 }}>{source.connectionGuide}</p>
      </div>

      <div className="detail-box">
        <h4>{labels.accessProfile}</h4>
        <div className="detail-row">
          <span>{labels.provider}</span>
          <b>{source.provider}</b>
        </div>
        <div className="detail-row">
          <span>{labels.access}</span>
          <b>{source.access}</b>
        </div>
        <div className="detail-row">
          <span>{labels.pricing}</span>
          <b>{source.price}</b>
        </div>
        <div className="detail-row">
          <span>{labels.authentication}</span>
          <b>{source.auth}</b>
        </div>
        <div className="detail-row">
          <span>{labels.freshness}</span>
          <b>{source.freshness}</b>
        </div>
        <div className="detail-row">
          <span>{labels.format}</span>
          <b>{source.format}</b>
        </div>
      </div>

      <EvaluationPanel
        runs={evaluationRuns}
        labels={labels}
        fallbackNotes={{
          evalHttpNote: source.evalHttpNote,
          evalAppSuccess: source.evalAppSuccess,
          evalFormatCheck: source.evalFormatCheck,
          evalRequiredParams: source.evalRequiredParams,
          evalFreshnessEvidence: source.evalFreshnessEvidence,
        }}
      />

      <div className="detail-box">
        <h4>
          {isSample ? labels.exampleEndpointSample : labels.publisherEndpoint}
        </h4>
        <div className="code">{source.endpointSample}</div>
        <p className="footer-note" style={{ marginTop: 10 }}>
          {labels.byokNote}
        </p>
      </div>
    </>
  );
}
