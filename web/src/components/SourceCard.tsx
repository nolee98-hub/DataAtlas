import Link from "next/link";
import { fieldLabel } from "@/i18n/field-label";
import { localePath, type Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";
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

function accessLabel(
  access: CatalogSourceView["access"],
  messages: Messages,
) {
  if (access === "Open") return messages.discover.accessOpen;
  if (access === "Key") return messages.discover.accessKey;
  return messages.discover.accessCommercial;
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

export function SourceCard({
  source,
  locale,
  messages,
}: {
  source: CatalogSourceView;
  locale: Locale;
  messages: Messages;
}) {
  const label = publicLabel(source, source.trustStatus, messages.status);
  const appChip = ledgerAppSuccessChip(source);
  const required = ledgerRequiredChip(source);
  const format = ledgerFormatChip(source);
  const checked = ledgerCheckedChip(source);
  const curated = source.recordKind === "curated";
  return (
    <Link className="api-card" href={localePath(locale, `/sources/${source.id}`)}>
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
            {accessLabel(source.access, messages)}
          </span>
        </div>
        <div
          className="eval-strip"
          aria-label={
            curated
              ? messages.discover.evalAriaLedger
              : messages.discover.evalAriaSample
          }
        >
          <div className="eval-line">
            <span className="eval-k">
              {curated
                ? messages.discover.evalOverall
                : messages.discover.evalAppSuccess}
            </span>
            <b className={successClass(appChip.text)}>{appChip.text}</b>
          </div>
          <div className="eval-line">
            <span className="eval-k">{messages.discover.evalRequired}</span>
            <b className={successClass(required)}>{required}</b>
          </div>
          <div className="eval-line">
            <span className="eval-k">{messages.discover.evalFormat}</span>
            <b className={successClass(format)}>{format}</b>
          </div>
          <div className="eval-line">
            <span className="eval-k">{messages.discover.evalChecked}</span>
            <b>{checked}</b>
          </div>
          {decisionFields(source, "card").map((field) => (
            <div className="eval-line" key={field.id}>
              <span className="eval-k">{fieldLabel(messages, field.id)}</span>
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
