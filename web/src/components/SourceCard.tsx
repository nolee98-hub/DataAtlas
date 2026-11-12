import Link from "next/link";
import type { SourceRecord } from "@/lib/types";
import { publicLabel } from "@/lib/catalog";

function accessLabel(access: SourceRecord["access"]) {
  if (access === "Open") return "Open access";
  if (access === "Key") return "API key";
  return "Commercial";
}

function accessClass(access: SourceRecord["access"]) {
  if (access === "Open") return "tag green";
  if (access === "Commercial") return "tag gold";
  return "tag";
}

function successClass(text: string) {
  return /Fail|Partial|Unknown/i.test(text) ? "eval-warn" : "eval-ok";
}

export function SourceCard({ source }: { source: SourceRecord }) {
  return (
    <Link className="api-card" href={`/sources/${source.id}`}>
      <div className="api-icon" aria-hidden>
        {source.icon}
      </div>
      <div>
        <div className="api-title">
          <h3>{source.name}</h3>
          <span className="sample-tag">{publicLabel(source)}</span>
        </div>
        <p className="api-desc">{source.use || source.description}</p>
        <div className="meta">
          <span className="tag">{source.country}</span>
          <span className="tag">{source.category}</span>
          <span className={accessClass(source.access)}>
            {accessLabel(source.access)}
          </span>
        </div>
        <div className="eval-strip" aria-label="Access Evaluation sample">
          <div className="eval-line">
            <span className="eval-k">App success</span>
            <b className={successClass(source.evalAppSuccess)}>
              {source.evalAppSuccess}
            </b>
          </div>
          <div className="eval-line">
            <span className="eval-k">Required</span>
            <b>{source.evalRequiredParams}</b>
          </div>
          <div className="eval-line">
            <span className="eval-k">Format</span>
            <b>{source.evalFormatCheck}</b>
          </div>
          <div className="eval-line">
            <span className="eval-k">Checked</span>
            <b>{source.evalLastChecked}</b>
          </div>
        </div>
        <div className="provider">
          {source.provider} · {source.id}
        </div>
      </div>
      <div className="card-right">
        <span>Not checked</span>
        <span aria-hidden>↗</span>
      </div>
    </Link>
  );
}
