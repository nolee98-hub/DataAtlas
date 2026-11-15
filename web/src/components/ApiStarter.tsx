"use client";

import { useState } from "react";
import type { Messages } from "@/i18n/messages";
import {
  buildApiStarter,
  type ApiStarterFormat,
} from "@/lib/api-starter";
import type { ConnectStripModel } from "@/lib/connect-strip";

type StarterLabels = Pick<
  Messages["detail"],
  | "apiStarterTitle"
  | "apiStarterBlurb"
  | "apiStarterCurl"
  | "apiStarterFetch"
  | "apiStarterCopy"
  | "apiStarterCopied"
  | "apiStarterMissingEndpoint"
  | "authentication"
  | "unknown"
>;

const FORMATS: ApiStarterFormat[] = ["curl", "fetch"];

export function ApiStarterView({
  labels,
  format,
  code,
  incomplete,
  authReminder,
  copied,
  onFormatChange,
  onCopy,
}: {
  labels: StarterLabels;
  format: ApiStarterFormat;
  code: string | null;
  incomplete: "missing-endpoint" | null;
  authReminder: string | null;
  copied: boolean;
  onFormatChange: (format: ApiStarterFormat) => void;
  onCopy: () => void;
}) {
  return (
    <section className="api-starter" aria-labelledby="api-starter-title">
      <h3 className="api-starter-title" id="api-starter-title">
        {labels.apiStarterTitle}
      </h3>
      <p className="api-starter-blurb">{labels.apiStarterBlurb}</p>
      {code ? (
        <div className="api-starter-panel">
          <div className="api-starter-toolbar">
            <div
              className="api-starter-formats"
              role="tablist"
              aria-label={labels.apiStarterTitle}
            >
              {FORMATS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={format === id}
                  className={
                    format === id
                      ? "api-starter-format is-active"
                      : "api-starter-format"
                  }
                  data-format={id}
                  onClick={() => onFormatChange(id)}
                >
                  {id === "curl" ? labels.apiStarterCurl : labels.apiStarterFetch}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={
                copied ? "api-starter-copy is-copied" : "api-starter-copy"
              }
              data-copy-format={format}
              onClick={onCopy}
            >
              {copied ? labels.apiStarterCopied : labels.apiStarterCopy}
            </button>
          </div>
          <pre className="api-starter-code" data-starter-code={format}>
            {code}
          </pre>
        </div>
      ) : (
        <p className="api-starter-incomplete" role="status">
          {incomplete === "missing-endpoint"
            ? labels.apiStarterMissingEndpoint
            : labels.unknown}
        </p>
      )}
      {authReminder ? (
        <p className="api-starter-auth">
          <span>{labels.authentication}</span>
          <b>{authReminder}</b>
        </p>
      ) : null}
    </section>
  );
}

export function ApiStarter({
  model,
  labels,
}: {
  model: ConnectStripModel;
  labels: StarterLabels;
}) {
  const starter = buildApiStarter(model);
  const [format, setFormat] = useState<ApiStarterFormat>("curl");
  const [copied, setCopied] = useState(false);
  const code = starter.codeFor(format);

  async function handleCopy() {
    if (!code || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <ApiStarterView
      labels={labels}
      format={format}
      code={code}
      incomplete={starter.incomplete}
      authReminder={starter.authReminder}
      copied={copied}
      onFormatChange={(next) => {
        setFormat(next);
        setCopied(false);
      }}
      onCopy={() => {
        void handleCopy();
      }}
    />
  );
}
