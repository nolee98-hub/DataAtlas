import type { InferSelectModel } from "drizzle-orm";
import type { verificationChecks } from "@/db/schema";
import { evaluationSectionTitle } from "@/lib/decision-profile";
import {
  selectRepresentativeCheck,
  type CheckForTrust,
  type TrustStatus,
} from "@/lib/trust/derive";

type CheckRow = InferSelectModel<typeof verificationChecks>;

const NON_GUARANTEE =
  "Verified means KnowTheShape recorded documentation and a local BYOK observation within the freshness window. It does not guarantee the publisher will succeed for you.";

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
}: {
  trustStatus: TrustStatus;
  checks: CheckRow[];
  now?: Date;
  /** O1 Shape B — not a Trust enum; suppresses Verified framing. */
  verificationSuspended?: boolean;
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
      <h4>{evaluationSectionTitle("curated")}</h4>
      {verificationSuspended ? (
        <>
          <p style={{ fontSize: 12, margin: "0 0 8px" }}>
            <b>Verification suspended — evidence under review</b>
          </p>
          <p style={{ fontSize: 12, margin: "0 0 8px" }} className="eval-warn">
            This source is currently not Verified. Its previous verification
            evidence is retained, but it is not being presented as a currently
            verified source while our evidence controls are under review.
          </p>
        </>
      ) : (
        <p style={{ fontSize: 12, margin: "0 0 8px" }}>
          Trust status: <b>{displayTrust}</b>
        </p>
      )}
      {!verificationSuspended &&
        (trustStatus === "VERIFIED" || trustStatus === "STALE") && (
          <p style={{ fontSize: 12, margin: "0 0 8px" }}>{NON_GUARANTEE}</p>
        )}
      {!verificationSuspended && trustStatus === "STALE" && (
        <p style={{ fontSize: 12, margin: "0 0 8px" }} className="eval-warn">
          Verification expired — treat as previously observed; re-check before
          relying.
        </p>
      )}
      {representative ? (
        <>
          <p style={{ fontSize: 12, margin: "0 0 8px" }}>
            Why this status · representative check{" "}
            {representative.checkedAt.toISOString()} by{" "}
            {representative.checkedBy}
            {representative.freshUntil
              ? ` · fresh until ${representative.freshUntil.toISOString()}`
              : ""}
          </p>
          <div className="detail-row">
            <span>Docs (snapshot)</span>
            <b>{representative.docsUrlSnapshot || "—"}</b>
          </div>
          <div className="detail-row">
            <span>Licence (snapshot)</span>
            <b>{representative.licenceUrlSnapshot || "—"}</b>
          </div>
          <div className="detail-row">
            <span>Licence notes</span>
            <b>{representative.licenceNotesSnapshot || "—"}</b>
          </div>
          <div className="detail-row">
            <span>Evidence run</span>
            <b>{representative.evaluationRunId || "—"}</b>
          </div>
        </>
      ) : (
        <p style={{ fontSize: 12 }}>No complete verification check on file.</p>
      )}
      {completeRows.length > 1 && (
        <>
          <h4 style={{ marginTop: 16 }}>Evidence history</h4>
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
                    {isRep ? " · Representative" : ""}
                    {expired ? " · Expired" : " · In window"} · {c.id}
                  </li>
                );
              })}
          </ul>
        </>
      )}
    </div>
  );
}
