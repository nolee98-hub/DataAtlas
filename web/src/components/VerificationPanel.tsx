import type { InferSelectModel } from "drizzle-orm";
import type { verificationChecks } from "@/db/schema";
import { fill, type Messages } from "@/i18n/messages";
import {
  selectRepresentativeCheck,
  type CheckForTrust,
  type TrustStatus,
} from "@/lib/trust/derive";

type CheckRow = InferSelectModel<typeof verificationChecks>;
type DetailLabels = Messages["detail"];

function toTrustCheck(c: CheckRow): CheckForTrust {
  return {
    id: c.id,
    sourceId: c.sourceId,
    result: c.result,
    evaluationRunId: c.evaluationRunId,
    freshUntil: c.freshUntil,
    freshnessClass: c.freshnessClass,
    checkedAt: c.checkedAt,
    createdAt: c.createdAt ?? c.checkedAt,
    docsUrlSnapshot: c.docsUrlSnapshot,
    licenceUrlSnapshot: c.licenceUrlSnapshot,
  };
}

export function VerificationPanel({
  trustStatus,
  checks,
  now = new Date(),
  verificationSuspended = false,
  labels,
}: {
  trustStatus: TrustStatus;
  checks: CheckRow[];
  now?: Date;
  /** O1 Shape B. Not a Trust enum. Suppresses Verified framing. */
  verificationSuspended?: boolean;
  labels: DetailLabels;
}) {
  const completeRows = [...checks].filter((c) => c.result === "complete");
  const representativeId = selectRepresentativeCheck(
    completeRows.map(toTrustCheck),
    now,
  )?.id;
  const representative =
    completeRows.find((c) => c.id === representativeId) ??
    [...completeRows].sort(
      (a, b) => b.checkedAt.getTime() - a.checkedAt.getTime(),
    )[0];

  const displayTrust = verificationSuspended ? "UNPUBLISHED" : trustStatus;

  return (
    <div className="detail-box">
      <h4>{labels.evaluationRecordedTitle}</h4>
      {verificationSuspended ? (
        <>
          <p style={{ fontSize: 12, margin: "0 0 8px" }}>
            <b>{labels.suspendedHeading}</b>
          </p>
          <p style={{ fontSize: 12, margin: "0 0 8px" }} className="eval-warn">
            {labels.suspendedBody}
          </p>
        </>
      ) : (
        <p style={{ fontSize: 12, margin: "0 0 8px" }}>
          {labels.trustStatus} <b>{displayTrust}</b>
        </p>
      )}
      {!verificationSuspended &&
        (trustStatus === "VERIFIED" || trustStatus === "STALE") && (
          <p style={{ fontSize: 12, margin: "0 0 8px" }}>{labels.nonGuarantee}</p>
        )}
      {!verificationSuspended && trustStatus === "STALE" && (
        <p style={{ fontSize: 12, margin: "0 0 8px" }} className="eval-warn">
          {labels.staleWarning}
        </p>
      )}
      {representative ? (
        <>
          <p style={{ fontSize: 12, margin: "0 0 8px" }}>
            {fill(labels.representativeLine, {
              time: representative.checkedAt.toISOString(),
              actor: representative.checkedBy,
              until: representative.freshUntil
                ? fill(labels.freshUntilClause, {
                    time: representative.freshUntil.toISOString(),
                  })
                : "",
            })}
          </p>
          <div className="detail-row">
            <span>{labels.docsSnapshot}</span>
            <b>{representative.docsUrlSnapshot || "—"}</b>
          </div>
          <div className="detail-row">
            <span>{labels.licenceSnapshot}</span>
            <b>{representative.licenceUrlSnapshot || "—"}</b>
          </div>
          <div className="detail-row">
            <span>{labels.licenceNotes}</span>
            <b>{representative.licenceNotesSnapshot || "—"}</b>
          </div>
          <div className="detail-row">
            <span>{labels.evidenceRun}</span>
            <b>{representative.evaluationRunId || "—"}</b>
          </div>
        </>
      ) : (
        <p style={{ fontSize: 12 }}>{labels.noCheck}</p>
      )}
      {completeRows.length > 1 && (
        <>
          <h4 style={{ marginTop: 16 }}>{labels.evidenceHistory}</h4>
          <ul style={{ fontSize: 12, paddingLeft: 18 }}>
            {completeRows
              .slice()
              .sort((a, b) => b.checkedAt.getTime() - a.checkedAt.getTime())
              .map((c) => {
                const expired =
                  c.freshUntil != null &&
                  now.getTime() > c.freshUntil.getTime();
                const isRep = c.id === representative?.id;
                return (
                  <li key={c.id}>
                    {c.checkedAt.toISOString()}
                    {isRep ? ` · ${labels.representative}` : ""}
                    {expired
                      ? ` · ${labels.expired}`
                      : ` · ${labels.inWindow}`}{" "}
                    · {c.id}
                  </li>
                );
              })}
          </ul>
        </>
      )}
    </div>
  );
}
