import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { DiscoverView } from "@/components/discover/DiscoverView";
import {
  SHORTLIST_CAP,
  buildDiscoverPageModel,
  readDiscoverQuery,
} from "@/components/discover/discover-page-model";
import { getMessages } from "@/i18n/messages";
import { isLocale, localePath } from "@/i18n/locales";
import { searchSources } from "@/lib/catalog";
import { listCatalogSources } from "@/lib/catalog-service";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function HomePage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const messages = getMessages(raw);
  const query = readDiscoverQuery(await searchParams);
  const { sources, source: catalogOrigin } = await listCatalogSources();
  const { results, total } = searchSources(sources, {
    q: query.q,
    regions: [...query.regions],
    categories: [...query.categories],
    access: [...query.access],
    limit: SHORTLIST_CAP,
  });
  const model = buildDiscoverPageModel({
    locale: raw,
    messages,
    query,
    catalogOrigin,
    results,
    total,
    homeHref: localePath(raw, "/"),
  });

  return (
    <AppShell
      density="catalog"
      locale={raw}
      messages={messages}
      origin={model.origin}
    >
      <DiscoverView model={model} />
    </AppShell>
  );
}
