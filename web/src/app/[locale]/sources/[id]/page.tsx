import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { SourceDetailSections } from "@/components/SourceDetailSections";
import { getMessages } from "@/i18n/messages";
import { isLocale, localePath } from "@/i18n/locales";
import { publicLabel } from "@/lib/catalog";
import {
  getCatalogSource,
  getSourceEvaluations,
  getSourceVerificationChecks,
} from "@/lib/catalog-service";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; id: string }>;

export default async function SourceDetailPage({ params }: { params: Params }) {
  const { locale: raw, id } = await params;
  if (!isLocale(raw)) notFound();
  const messages = getMessages(raw);
  const { source } = await getCatalogSource(id);
  if (!source) notFound();
  const evaluationRuns = await getSourceEvaluations(id);
  const checks = await getSourceVerificationChecks(id);
  return (
    <AppShell crumb={source.name} locale={raw} messages={messages}>
      <div className="detail">
        <Link className="back-link" href={localePath(raw, "/")}>
          {messages.detail.back}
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
            {publicLabel(source, source.trustStatus, messages.status)}
          </span>
        </div>
        <p style={{ color: "var(--muted)", marginTop: 10 }}>{source.description}</p>
        <SourceDetailSections
          source={source}
          checks={checks}
          evaluationRuns={evaluationRuns}
          messages={messages}
        />
      </div>
    </AppShell>
  );
}
