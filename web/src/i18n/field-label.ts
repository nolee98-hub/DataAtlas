import type { Messages } from "@/i18n/message-types";

const FIELD_LABELS: Record<string, (messages: Messages) => string> = {
  howToStart: (messages) => messages.detail.howToStart,
  accessClarity: (messages) => messages.detail.accessClarity,
  docsClarity: (messages) => messages.detail.docsClarity,
  docs: (messages) => messages.detail.publisherDocs,
  licence: (messages) => messages.detail.licence,
  coverage: (messages) => messages.detail.coverage,
  freshnessEvidence: (messages) => messages.detail.freshnessEvidence,
  evidence: (messages) => messages.detail.evidence,
  knownFailure: (messages) => messages.detail.knownFailure,
  appSuccess: (messages) => messages.discover.evalAppSuccess,
  required: (messages) => messages.discover.evalRequired,
  format: (messages) => messages.detail.format,
  checked: (messages) => messages.discover.evalChecked,
};

export function fieldLabel(messages: Messages, id: string): string {
  const label = FIELD_LABELS[id];
  if (!label) throw new Error(`No chrome label for field ${id}`);
  return label(messages);
}
