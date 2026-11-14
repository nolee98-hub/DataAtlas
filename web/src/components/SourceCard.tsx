import Link from "next/link";
import {
  decisionFields,
  type DecisionField,
} from "@/lib/decision-profile";
import type { CatalogSourceView } from "@/lib/types";
import {
  ledgerAppSuccessChip,
  ledgerCheckedChip,
  ledgerFormatChip,
  ledgerRequiredChip,
  publicLabel,
} from "@/lib/catalog";

function accessLabel(access: CatalogSourceView["access"]) {
  if (access === "Open") return "Open access";
  if (access === "Key") return "API key";
  return "Commercial";
}

function accessClass(access: CatalogSourceView["access"]) {
  if (access === "Open") return "tag green";
  if (access === "Commercial") return "tag gold";
  return "tag";
}

function successClass(text: string) {
  return /Fail|Partial|Unknown|No ledger|NOT_TESTED/i.test(text)
    ? "eval-warn"
    : "eval-ok";
}

function toneClass(tone: DecisionField["tone"]) {
  if (tone === "warn") return "eval-warn";
  if (tone === "ok") return "eval-ok";
  return undefined;
}

export function SourceCard({ source }: { source: CatalogSourceView }) {
  const label = publicLabel(source, source.trustStatus);
  const appChip = ledgerAppSuccessChip(source);
  const required = ledgerRequiredChip(source);
  const format = ledgerFormatChip(source);
  const checked = ledgerCheckedChip(source);
  return (
    <Link className="api-card" href={`/sources/${source.id}`}>
      <div className="api-icon" aria-hidden>
        {source.icon}
      </div>
      <div>
        <div className="api-title">
          <h3>{source.name}</h3>
          <span className="sample-tag">{label}</span>
        </div>
        <p className="api-desc">{source.use || source.description}</p>
        <div className="meta">
          <span className="tag">{source.country}</span>
          <span className="tag">{source.category}</span>
          <span className={accessClass(source.access)}>
            {accessLabel(source.access)}
          </span>
        </div>
        <div
          className="eval-strip"
          aria-label={
            source.recordKind === "curated"
              ? "Access Evaluation from ledger"
              : "Access Evaluation (sample)"
          }
        >
          <div className="eval-line">
            <span className="eval-k">
              {source.recordKind === "curated"
                ? "Eval overall"
                : "App success"}
            </span>
            <b className={successClass(appChip.text)}>{appChip.text}</b>
          </div>
          <div className="eval-line">
            <span className="eval-k">Required</span>
            <b className={successClass(required)}>{required}</b>
          </div>
          <div className="eval-line">
            <span className="eval-k">Format</span>
            <b className={successClass(format)}>{format}</b>
          </div>
          <div className="eval-line">
            <span className="eval-k">Checked</span>
            <b>{checked}</b>
          </div>
          {decisionFields(source, "card").map((field) => (
            <div className="eval-line" key={field.id}>
              <span className="eval-k">{field.label}</span>
              <b className={toneClass(field.tone)}>{field.value}</b>
            </div>
          ))}
        </div>
        <div className="provider">
          {source.provider} · {source.id}
        </div>
      </div>
      <div className="card-right">
        <span>{label}</span>
        <span aria-hidden>↗</span>
      </div>
    </Link>
  );
}
