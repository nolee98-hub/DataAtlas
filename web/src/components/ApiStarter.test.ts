import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ApiStarter, ApiStarterView } from "@/components/ApiStarter";
import { SourceDetailSections } from "@/components/SourceDetailSections";
import { getMessages } from "@/i18n/messages";
import { buildApiStarter } from "@/lib/api-starter";
import { buildConnectStrip } from "@/lib/connect-strip";
import type { CatalogSourceView } from "@/lib/types";

const EXAMPLE =
  "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&sta=HOK";

function source(
  overrides: Partial<CatalogSourceView> = {},
): CatalogSourceView {
  return {
    id: "HK-MTR-NEXTTRAIN",
    name: "MTR Next Train Schedule",
    provider: "MTR",
    country: "Hong Kong",
    region: "East Asia",
    category: "Mobility",
    access: "Open",
    price: "Free",
    auth: "No key",
    coverage: "Hong Kong",
    freshness: "Near real-time",
    format: "REST · JSON",
    description: "Next train times.",
    docsUrl: "https://data.gov.hk/en-data/dataset/mtr-data2-nexttrain-data",
    endpointSample: EXAMPLE,
    icon: "·",
    tags: [],
    recordKind: "curated",
    use: "Show next-train times.",
    howToStart: "Call the publisher with GET.",
    accessClarity: "Open GET; BYOK to publisher",
    docsClarity: "Official dataset page.",
    evalHttpNote: "",
    evalAppSuccess: "",
    evalFormatCheck: "",
    evalRequiredParams: "line, sta required",
    evalFreshnessEvidence: "",
    evalLastChecked: "",
    knownFailure: "",
    connectionGuide: "Use your own client.",
    trustStatus: "VERIFIED",
    ...overrides,
  };
}

function labels() {
  return getMessages("en").detail;
}

describe("ApiStarter", () => {
  it("switches the visible code between cURL and JavaScript Fetch", () => {
    const starter = buildApiStarter(buildConnectStrip(source()));
    const curlHtml = renderToStaticMarkup(
      createElement(ApiStarterView, {
        labels: labels(),
        format: "curl",
        code: starter.curl,
        incomplete: null,
        authReminder: starter.authReminder,
        copied: false,
        onFormatChange: () => undefined,
        onCopy: () => undefined,
      }),
    );
    const fetchHtml = renderToStaticMarkup(
      createElement(ApiStarterView, {
        labels: labels(),
        format: "fetch",
        code: starter.fetch,
        incomplete: null,
        authReminder: starter.authReminder,
        copied: false,
        onFormatChange: () => undefined,
        onCopy: () => undefined,
      }),
    );

    expect(curlHtml).toContain("api-starter-panel");
    expect(curlHtml).toContain("curl -X GET");
    expect(curlHtml).toContain(
      "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&amp;sta=HOK",
    );
    expect(fetchHtml).toContain("fetch(");
    expect(fetchHtml).toContain("method: &quot;GET&quot;");
    expect(fetchHtml).toContain("line=AEL&amp;sta=HOK");
    expect(fetchHtml).not.toContain("curl -X GET");
  });

  it("copies the currently selected example text", async () => {
    const writeText = vi.fn(async (_text: string) => undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const record = source();
    const starter = buildApiStarter(buildConnectStrip(record));

    expect(starter.codeFor("curl")).toBe(starter.curl);
    expect(starter.codeFor("fetch")).toBe(starter.fetch);

    await writeText(starter.codeFor("fetch")!);
    expect(writeText).toHaveBeenCalledWith(starter.fetch);

    vi.unstubAllGlobals();
  });

  it("shows copy feedback when copied is true", () => {
    const starter = buildApiStarter(buildConnectStrip(source()));
    const html = renderToStaticMarkup(
      createElement(ApiStarterView, {
        labels: labels(),
        format: "curl",
        code: starter.curl,
        incomplete: null,
        authReminder: starter.authReminder,
        copied: true,
        onFormatChange: () => undefined,
        onCopy: () => undefined,
      }),
    );

    expect(html).toContain("is-copied");
    expect(html).toContain(labels().apiStarterCopied);
    expect(html).not.toContain(`>${labels().apiStarterCopy}<`);
  });

  it("explains when the endpoint is missing instead of fabricating a request", () => {
    const html = renderToStaticMarkup(
      createElement(ApiStarter, {
        model: buildConnectStrip(source({ endpointSample: "" })),
        labels: labels(),
      }),
    );

    expect(html).toContain(labels().apiStarterMissingEndpoint);
    expect(html).not.toContain("curl -X");
    expect(html).not.toContain("fetch(");
  });

  it("keeps sample and suspended notices and Connect Strip above the starter", () => {
    const sample = renderToStaticMarkup(
      createElement(SourceDetailSections, {
        source: source({ recordKind: "sample", trustStatus: "OBSERVED" }),
        checks: [],
        evaluationRuns: [],
        messages: getMessages("en"),
      }),
    );
    const suspended = renderToStaticMarkup(
      createElement(SourceDetailSections, {
        source: source({
          verificationSuspendedAt: "2026-11-01T00:00:00.000Z",
        }),
        checks: [],
        evaluationRuns: [],
        messages: getMessages("en"),
      }),
    );

    expect(sample).toContain(labels().noticeSample);
    expect(suspended).toContain(labels().noticeSuspended);
    expect(sample.indexOf("connect-strip")).toBeLessThan(
      sample.indexOf("api-starter"),
    );
    expect(sample.indexOf("api-starter")).toBeLessThan(
      sample.indexOf("decide-box"),
    );
    expect(sample).toContain("Start a request");
    expect(sample).toContain(labels().apiStarterTitle);
  });
});
