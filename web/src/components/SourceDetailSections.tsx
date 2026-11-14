import type { ComponentProps } from "react";
import { ConnectStrip } from "@/components/ConnectStrip";
import { EvaluationPanel } from "@/components/EvaluationPanel";
import { VerificationPanel } from "@/components/VerificationPanel";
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
}: {
  source: CatalogSourceView;
  checks: ComponentProps<typeof VerificationPanel>["checks"];
  evaluationRuns: StoredEvaluationRun[];
}) {
  const isSample = source.recordKind === "sample";
  const suspended = isVerificationSuspended(source);

  return (
    <>
      {isSample ? (
        <div className="notice">
          Illustrative record. Evaluation evidence below is sample-labelled and
          does not prove a live publisher works today. KnowTheShape does not
          proxy calls or store publisher credentials (BYOK).
        </div>
      ) : suspended ? (
        <div className="notice">
          Verification suspended — evidence under review. This source is not
          presented as currently Verified. Suspension does not mean the
          publisher API is unavailable. KnowTheShape does not proxy calls or
          store publisher credentials (BYOK).
        </div>
      ) : (
        <div className="notice">
          Curated catalog record. Trust and evaluation are separate. KnowTheShape
          does not proxy calls or store publisher credentials (BYOK).
        </div>
      )}

      <ConnectStrip model={buildConnectStrip(source)} />

      <div className="detail-box decide-box">
        <h4>Decide before you connect</h4>
        {decisionFields(source, "detail").map((field) => (
          <div className="detail-row" key={field.id}>
            <span>{field.label}</span>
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
        />
      )}

      <div className="detail-box">
        <h4>Connection Guidance · thin</h4>
        <p style={{ fontSize: 12, margin: "0 0 8px" }}>{source.use}</p>
        <p style={{ fontSize: 12, margin: "0 0 8px" }}>{source.howToStart}</p>
        <p style={{ fontSize: 12, margin: 0 }}>{source.connectionGuide}</p>
      </div>

      <div className="detail-box">
        <h4>Access profile</h4>
        <div className="detail-row">
          <span>Provider</span>
          <b>{source.provider}</b>
        </div>
        <div className="detail-row">
          <span>Access</span>
          <b>{source.access}</b>
        </div>
        <div className="detail-row">
          <span>Pricing</span>
          <b>{source.price}</b>
        </div>
        <div className="detail-row">
          <span>Authentication</span>
          <b>{source.auth}</b>
        </div>
        <div className="detail-row">
          <span>Freshness</span>
          <b>{source.freshness}</b>
        </div>
        <div className="detail-row">
          <span>Format</span>
          <b>{source.format}</b>
        </div>
      </div>

      <EvaluationPanel
        runs={evaluationRuns}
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
          {isSample ? "Example endpoint · simulated" : "Publisher endpoint"}
        </h4>
        <div className="code">{source.endpointSample}</div>
        <p className="footer-note" style={{ marginTop: 10 }}>
          BYOK only. KnowTheShape does not store publisher credentials or proxy
          requests.
        </p>
      </div>
    </>
  );
}
