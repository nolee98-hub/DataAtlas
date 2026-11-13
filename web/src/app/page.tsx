import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { SourceCard } from "@/components/SourceCard";
import { searchSources, shortlistResultsCopy } from "@/lib/catalog";
import { listCatalogSources } from "@/lib/catalog-service";
import type { AccessModel } from "@/lib/types";

export const dynamic = "force-dynamic";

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

export default async function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const q = one(sp.q);
  const regions = many(sp.region);
  const categories = many(sp.category);
  const access = many(sp.access) as AccessModel[];

  const { sources, source: catalogOrigin } = await listCatalogSources();
  const { results, total } = searchSources(sources, {
    q,
    regions,
    categories,
    access,
    limit: 5,
  });
  const copy = shortlistResultsCopy(results);
  const allSample =
    results.length > 0 && results.every((r) => r.recordKind === "sample");

  return (
    <AppShell>
      <div className="eyebrow">
        <span className="dot" /> Access evaluation for builders
      </div>
      <section className="hero">
        <h1>Evaluate a source before you connect.</h1>
        <p>
          Describe the data you need. This Phase 1 catalog shows up to five
          matches with Access Evaluation fields and thin connection steps.{" "}
          {copy.heroCaveat}
        </p>
      </section>
      <p className="footer-note" style={{ marginBottom: 12 }}>
        Catalog origin:{" "}
        <strong>
          {catalogOrigin === "database" ? "database" : "sample-fallback"}
        </strong>
        {catalogOrigin === "sample-fallback"
          ? " — run npm run db:setup for DB-backed mode."
          : " — sample fixtures plus any published VERIFIED curated sources."}
      </p>

      <section className="search-card">
        <form className="search-row" action="/" method="get">
          <div className="search-wrap">
            <span aria-hidden>⌕</span>
            <input
              name="q"
              defaultValue={q}
              placeholder="Describe the data you need… e.g. Hong Kong open data for a district map"
              aria-label="Search sources"
            />
          </div>
          <button className="search-btn" type="submit">
            Search sources →
          </button>
        </form>
        <div className="suggestions">
          <small>Try:</small>
          {SUGGESTIONS.map((s) => (
            <Link
              key={s}
              className="suggestion"
              href={`/?q=${encodeURIComponent(s)}`}
            >
              {s}
            </Link>
          ))}
        </div>
      </section>

      <div className="section-head">
        <div>
          <h2>Shortlist with Access Evaluation</h2>
          <p>{copy.sectionBlurb}</p>
        </div>
      </div>

      <div className="layout">
        <aside className="filters">
          <form action="/" method="get">
            <input type="hidden" name="q" value={q} />
            <div className="filter-title">Region</div>
            {["Southeast Asia", "East Asia", "South Asia"].map((r) => (
              <label key={r} className="filter-option">
                <input
                  type="checkbox"
                  name="region"
                  value={r}
                  defaultChecked={regions.includes(r)}
                />
                {r}
              </label>
            ))}
            <div className="filter-title">Data category</div>
            {[
              "Public data",
              "Mobility",
              "Commerce",
              "Climate",
              "Business",
            ].map((c) => (
              <label key={c} className="filter-option">
                <input
                  type="checkbox"
                  name="category"
                  value={c}
                  defaultChecked={categories.includes(c)}
                />
                {c}
              </label>
            ))}
            <div className="filter-title">Access model</div>
            {(
              [
                ["Open", "Open access"],
                ["Key", "API key required"],
                ["Commercial", "Commercial"],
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
              Apply filters
            </button>
          </form>
        </aside>

        <section>
          <div className="results-top">
            <span>
              <strong>
                {total > 5 ? `5 of ${total}` : String(results.length)} source
                {results.length === 1 ? "" : "s"}
              </strong>{" "}
              {q ? `for “${q}”` : "matching your filters"}
              {total > 5 ? " · validation view shows at most 5" : ""}
            </span>
            <span>
              {allSample
                ? "All listings marked as sample"
                : "Trust and Evaluation shown per source"}
            </span>
          </div>

          {results.length === 0 ? (
            <div className="empty">
              <strong>No matching sources</strong>
              <div>Try removing a filter or broadening your search.</div>
            </div>
          ) : (
            <div className="cards">
              {results.map((s) => (
                <SourceCard key={s.id} source={s} />
              ))}
            </div>
          )}

          <p className="footer-note">
            Sample fixtures remain illustrative. Published curated sources show
            derived trust from local BYOK evidence. KnowTheShape does not call
            publishers on your behalf. BYOK — connect with your own credentials.
          </p>
        </section>
      </div>
    </AppShell>
  );
}
