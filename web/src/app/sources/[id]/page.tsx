import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { EvaluationPanel } from "@/components/EvaluationPanel";
import { VerificationPanel } from "@/components/VerificationPanel";
import {
  decisionFields,
  type DecisionField,
} from "@/lib/decision-profile";
import { isVerificationSuspended, publicLabel } from "@/lib/catalog";
import {
  getCatalogSource,
  getSourceEvaluations,
  getSourceVerificationChecks,
} from "@/lib/catalog-service";

export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

function toneClass(tone: DecisionField["tone"]) {
  if (tone === "warn") return "eval-warn";
  if (tone === "ok") return "eval-ok";
  return undefined;
}

export default async function SourceDetailPage({
  params,
}: {
  params: Params;
}) {
  const { id } = await params;
  const { source } = await getCatalogSource(id);
  if (!source) notFound();
  const evaluationRuns = await getSourceEvaluations(id);
  const checks = await getSourceVerificationChecks(id);
  const isSample = source.recordKind === "sample";
  const suspended = isVerificationSuspended(source);

  return (
    <AppShell crumb={source.name}>
      <div className="detail">
        <Link className="back-link" href="/">
          ← Back to shortlist
        </Link>
        <div
          className="api-icon"
          style={{ width: 48, height: 48, fontSize: 22, marginTop: 16 }}
        >
          {source.icon}
        </div>
        <h1>{source.name}</h1>
        <div className="meta">
          <span className="tag">{source.country}</span>
          <span className="tag">{source.category}</span>
          <span className="sample-tag">
            {publicLabel(source, source.trustStatus)}
          </span>
        </div>
        <p style={{ color: "var(--muted)", marginTop: 10 }}>{source.description}</p>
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

        {!isSample && (
          <VerificationPanel
            trustStatus={source.trustStatus}
            checks={checks}
            verificationSuspended={suspended}
          />
        )}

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
      </div>
    </AppShell>
  );
}
