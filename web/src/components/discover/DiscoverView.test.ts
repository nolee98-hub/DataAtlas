import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { AppShell } from "@/components/AppShell";
import { DiscoverView } from "@/components/discover/DiscoverView";
import {
  buildDiscoverPageModel,
  readDiscoverQuery,
} from "@/components/discover/discover-page-model";
import { getMessages } from "@/i18n/messages";
import type { CatalogSourceView } from "@/lib/types";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children?: ReactNode;
  }) => createElement("a", { href, ...props }, children),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/en",
  useRouter: () => ({ push: () => undefined }),
  useSearchParams: () => ({ toString: () => "" }),
}));

const messages = getMessages("en");

function source(
  id: string,
  overrides: Partial<CatalogSourceView> = {},
): CatalogSourceView {
  return {
    id,
    name: `Name ${id}`,
    provider: `Provider ${id}`,
    country: "Hong Kong",
    region: "East Asia",
    category: "Mobility",
    access: "Open",
    price: "Free",
    auth: "No key",
    coverage: "Hong Kong",
    freshness: "Periodic",
    format: "JSON",
    description: "A listing.",
    docsUrl: "",
    endpointSample: "https://api.sample-data.test/example",
    icon: "↗",
    tags: [],
    recordKind: "sample",
    use: `Use ${id}`,
    howToStart: "Open the publisher page yourself.",
    accessClarity: "Open access.",
    docsClarity: "Docs summarised.",
    evalHttpNote: "",
    evalAppSuccess: "Partial",
    evalFormatCheck: "JSON",
    evalRequiredParams: "API key",
    evalFreshnessEvidence: "",
    evalLastChecked: "2026-11-12",
    knownFailure: "",
    connectionGuide: "Use your own client.",
    trustStatus: "UNPUBLISHED",
    ...overrides,
  };
}

function page(results: CatalogSourceView[], total = results.length) {
  return buildDiscoverPageModel({
    locale: "en",
    messages,
    query: readDiscoverQuery({
      q: "Hong Kong transport arrivals",
      region: "East Asia",
      access: "Open",
    }),
    catalogOrigin: "sample-fallback",
    results,
    total,
    homeHref: "/en",
  });
}

function htmlFor(results: CatalogSourceView[], total = results.length) {
  const model = page(results, total);
  return renderToStaticMarkup(
    createElement(AppShell, {
      density: "catalog",
      locale: "en",
      messages,
      origin: model.origin,
      children: createElement(DiscoverView, { model }),
    }),
  );
}

function boardHead(html: string) {
  const start = html.indexOf('class="board-head"');
  const end = html.indexOf('class="ledger-row"');
  return html.slice(start, end === -1 ? html.length : end);
}

describe("Discover view", () => {
  it("renders a catalog workbench with GET search, a five-cap, and no workspace focus", () => {
    const html = htmlFor(
      ["a", "b", "c", "d", "e", "f"].map((id) => source(id)),
      12,
    );

    expect(html).toContain("shell-catalog");
    expect(html).toContain("workbench");
    expect(html).toContain('method="get"');
    expect(html).toContain('name="q"');
    expect(html).toContain('name="region"');
    expect(html).toContain('name="category"');
    expect(html).toContain('name="access"');
    expect(html).toContain("5 of 12 sources");
    expect(html).toContain(messages.discover.resultsCap);
    expect(html).toContain(messages.discover.heroBody);
    expect(html).toContain('class="instrument-need"');
    expect(html).toContain("filter-disclosure");
    expect(html).toContain(messages.discover.filtersToggle);
    expect(html).toContain("East Asia");
    expect(html).toContain("Open access");
    expect(html).not.toContain(messages.discover.heroTitle);
    expect(html).not.toContain('class="hero"');
    expect(html).not.toContain(messages.common.mvpFocus);
    expect(html).not.toContain(messages.common.mvpFocusB);
    expect(html).not.toContain(messages.common.phasePill);
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toContain(messages.discover.shortlistTitle);
    expect(html).toContain('href="/en/sources/a"');
    expect(html).not.toContain('href="/en/sources/f"');
    expect(html).toContain("Hong%20Kong%20transport%20arrivals");
    expect(html).toContain(messages.discover.catalogOriginSample);
  });

  it("shares three column headers and prints slot 0 as a per-row label", () => {
    const html = htmlFor([
      source("sample-row"),
      source("curated-row", {
        recordKind: "curated",
        trustStatus: "VERIFIED",
        published: true,
        evaluationOverall: "PASS",
        evaluationRequired: "line, sta",
        evaluationFormat: "JSON",
        evaluationCheckedAt: "2026-11-12T00:00:00.000Z",
      }),
    ]);
    const head = boardHead(html);

    expect(html).toContain('role="table"');
    expect(head).toContain(messages.discover.evalRequired);
    expect(head).toContain(messages.discover.evalFormat);
    expect(head).toContain(messages.discover.evalChecked);
    expect(head).not.toContain(messages.discover.evalAppSuccess);
    expect(head).not.toContain(messages.discover.evalOverall);
    expect(head).not.toContain("App success / Overall");
    expect(html).toContain('class="eval-k"');
    expect(html).toContain(messages.discover.evalAppSuccess);
    expect(html).toContain(messages.discover.evalOverall);
    expect(html).not.toContain("card-right");

    const sampleAt = html.indexOf("Name sample-row");
    const curatedAt = html.indexOf("Name curated-row");
    const sampleSlice = html.slice(sampleAt, curatedAt);
    expect(sampleSlice.split(messages.status.sample).length - 1).toBe(1);
    expect(sampleSlice).not.toContain(messages.status.verified);
  });

  it("keeps the instrument and the empty copy when nothing matches", () => {
    const html = htmlFor([]);
    expect(html).toContain(messages.discover.emptyTitle);
    expect(html).toContain(messages.discover.emptyBody);
    expect(html).toContain('name="q"');
    expect(html).not.toContain('class="ledger-row"');
    expect(html).not.toContain('class="board-head"');
    expect(html).toContain(messages.discover.footerNote);
  });

  it("leaves the workspace shell on Detail", () => {
    const html = renderToStaticMarkup(
      createElement(AppShell, {
        locale: "en",
        messages,
        crumb: "MTR Next Train",
        children: createElement("p", null, "detail body"),
      }),
    );
    expect(html).toContain(messages.common.mvpFocusB);
    expect(html).toContain(messages.common.phasePill);
    expect(html).toContain("MTR Next Train");
    expect(html).toContain("detail body");
    expect(html).not.toContain("shell-catalog");
  });
});
