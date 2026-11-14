import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { SourceCard } from "@/components/SourceCard";
import { fill, getMessages } from "@/i18n/messages";
import { isLocale, localePath } from "@/i18n/locales";
import { isVerificationSuspended, searchSources } from "@/lib/catalog";
import { listCatalogSources } from "@/lib/catalog-service";
import { parseAccessModels } from "@/lib/types";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function one(v: string | string[] | undefined): string {
  if (Array.isArray(v)) return v[0] ?? "";
  return v ?? "";
}

function many(v: string | string[] | undefined): string[] {
  if (!v) return [];
  return Array.isArray(v) ? v.filter(Boolean) : [v];
}

const SUGGESTIONS = [
  "Hong Kong open district data",
  "Hong Kong transport arrivals",
  "Population data for Japan",
  "Singapore",
];

const REGIONS = ["Southeast Asia", "East Asia", "South Asia"];
const CATEGORIES = [
  "Public data",
  "Mobility",
  "Commerce",
  "Climate",
  "Business",
];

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
  const copy = messages.discover;
  const home = localePath(raw, "/");

  const sp = await searchParams;
  const q = one(sp.q);
  const regions = many(sp.region);
  const categories = many(sp.category);
  const access = parseAccessModels(many(sp.access));

  const { sources, source: catalogOrigin } = await listCatalogSources();
  const { results, total } = searchSources(sources, {
    q,
    regions,
    categories,
    access,
    limit: 5,
  });
  const hasCuratedVerified = results.some(
    (source) =>
      source.recordKind === "curated" &&
      source.trustStatus === "VERIFIED" &&
      !isVerificationSuspended(source),
  );
  const allSample =
    results.length > 0 && results.every((source) => source.recordKind === "sample");
  const countLabel =
    total > 5
      ? fill(copy.resultsCapped, { total })
      : fill(results.length === 1 ? copy.resultsOne : copy.resultsMany, {
          n: results.length,
        });
  const scope = q ? fill(copy.resultsFor, { query: q }) : copy.resultsMatching;

  return (
    <AppShell locale={raw} messages={messages} crumb={messages.common.discoverNav}>
      <div className="eyebrow">
        <span className="dot" /> {copy.eyebrow}
      </div>
      <section className="hero">
        <h1>{copy.heroTitle}</h1>
        <p>
          {copy.heroBody}{" "}
          {hasCuratedVerified ? copy.heroCaveatVerified : copy.heroCaveatSample}
        </p>
      </section>
      <p className="footer-note" style={{ marginBottom: 12 }}>
        {copy.catalogOrigin}{" "}
        <strong>
          {catalogOrigin === "database"
            ? copy.catalogOriginDb
            : copy.catalogOriginSample}
        </strong>
        {catalogOrigin === "sample-fallback"
          ? copy.catalogOriginSampleNote
          : copy.catalogOriginDbNote}
      </p>

      <section className="search-card">
        <form className="search-row" action={home} method="get">
          <div className="search-wrap">
            <span aria-hidden>⌕</span>
            <input
              name="q"
              defaultValue={q}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchAria}
            />
          </div>
          <button className="search-btn" type="submit">
            {copy.searchButton}
          </button>
        </form>
        <div className="suggestions">
          <small>{copy.tryLabel}</small>
          {SUGGESTIONS.map((suggestion) => (
            <Link
              key={suggestion}
              className="suggestion"
              href={`${home}?q=${encodeURIComponent(suggestion)}`}
            >
              {suggestion}
            </Link>
          ))}
        </div>
      </section>

      <div className="section-head">
        <div>
          <h2>{copy.shortlistTitle}</h2>
          <p>
            {hasCuratedVerified ? copy.sectionBlurbMixed : copy.sectionBlurbSample}
          </p>
        </div>
      </div>

      <div className="layout">
        <aside className="filters">
          <form action={home} method="get">
            <input type="hidden" name="q" value={q} />
            <div className="filter-title">{copy.filtersRegion}</div>
            {REGIONS.map((region) => (
              <label key={region} className="filter-option">
                <input
                  type="checkbox"
                  name="region"
                  value={region}
                  defaultChecked={regions.includes(region)}
                />
                {region}
              </label>
            ))}
            <div className="filter-title">{copy.filtersCategory}</div>
            {CATEGORIES.map((category) => (
              <label key={category} className="filter-option">
                <input
                  type="checkbox"
                  name="category"
                  value={category}
                  defaultChecked={categories.includes(category)}
                />
                {category}
              </label>
            ))}
            <div className="filter-title">{copy.filtersAccess}</div>
            {(
              [
                ["Open", copy.accessOpen],
                ["Key", copy.accessKey],
                ["Commercial", copy.accessCommercial],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="filter-option">
                <input
                  type="checkbox"
                  name="access"
                  value={value}
                  defaultChecked={access.includes(value)}
                />
                {label}
              </label>
            ))}
            <button className="search-btn" type="submit" style={{ marginTop: 14, height: 40, width: "100%" }}>
              {copy.applyFilters}
            </button>
          </form>
        </aside>

        <section>
          <div className="results-top">
            <span>
              <strong>{countLabel}</strong> {scope}
              {total > 5 ? ` · ${copy.resultsCap}` : ""}
            </span>
            <span>{allSample ? copy.allSample : copy.trustEvalShown}</span>
          </div>

          {results.length === 0 ? (
            <div className="empty">
              <strong>{copy.emptyTitle}</strong>
              <div>{copy.emptyBody}</div>
            </div>
          ) : (
            <div className="cards">
              {results.map((source) => (
                <SourceCard
                  key={source.id}
                  source={source}
                  locale={raw}
                  messages={messages}
                />
              ))}
            </div>
          )}

          <p className="footer-note">{copy.footerNote}</p>
        </section>
      </div>
    </AppShell>
  );
}
