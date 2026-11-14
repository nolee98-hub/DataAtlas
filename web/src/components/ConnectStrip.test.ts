import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ConnectStrip } from "@/components/ConnectStrip";
import { SourceDetailSections } from "@/components/SourceDetailSections";
import type { Locale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { buildConnectStrip } from "@/lib/connect-strip";
import type { CatalogSourceView } from "@/lib/types";

const EXAMPLE =
  "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&sta=HOK";

function source(
  overrides: Partial<CatalogSourceView> = {},
): CatalogSourceView {
  return {
    id: "TEST-1",
    name: "Test source",
    provider: "Test publisher",
    country: "Hong Kong",
    region: "East Asia",
    category: "Mobility",
    access: "Open",
    price: "Free",
    auth: "No key",
    coverage: "UNKNOWN",
    freshness: "",
    format: "REST · JSON",
    description: "A catalog record.",
    docsUrl: "",
    endpointSample: EXAMPLE,
    icon: "·",
    tags: [],
    recordKind: "curated",
    use: "Show the next departure.",
    howToStart: "Call the publisher URL with your own client.",
    accessClarity: "Open GET; BYOK to publisher",
    docsClarity: "Official dataset page.",
    evalHttpNote: "HTTP note stays in the evaluation section.",
    evalAppSuccess: "PASS with line and sta.",
    evalFormatCheck: "JSON",
    evalRequiredParams: "line, sta required",
    evalFreshnessEvidence: "",
    evalLastChecked: "",
    knownFailure: "",
    connectionGuide: "Use your own client. KnowTheShape does not proxy.",
    trustStatus: "OBSERVED",
    ...overrides,
  };
}

function stripHtml(
  record: CatalogSourceView = source(),
  locale: Locale = "en",
) {
  return renderToStaticMarkup(
    createElement(ConnectStrip, {
      model: buildConnectStrip(record),
      labels: getMessages(locale).detail,
    }),
  );
}

function pageHtml(record: CatalogSourceView, locale: Locale = "en") {
  return renderToStaticMarkup(
    createElement(SourceDetailSections, {
      source: record,
      checks: [],
      evaluationRuns: [],
      messages: getMessages(locale),
    }),
  );
}

function paramRow(html: string, name: string) {
  const match = html.match(
    new RegExp(`data-connect-param="${name}"[\\s\\S]*?</div>`),
  );
  return match?.[0] ?? "";
}

describe("ConnectStrip", () => {
  it("shows the endpoint sample as the example request", () => {
    const html = stripHtml();

    expect(html).toContain("Start a request");
    expect(html).toContain("connect-strip");
    expect(html).toContain("GET");
    expect(html).toContain(
      "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php",
    );
    expect(html).toContain("line=AEL");
    expect(html).toContain("sta=HOK");
    expect(html.indexOf("connect-base")).toBeLessThan(
      html.indexOf("connect-query"),
    );
  });

  it("shows auth and format as stored", () => {
    const html = stripHtml();

    expect(html).toContain("No key");
    expect(html).toContain("REST · JSON");
    expect(html).not.toContain('class="eval-warn">No key');
    expect(html).not.toContain('class="eval-warn">REST');
  });

  it("does not label an optional query param required", () => {
    const html = stripHtml(
      source({
        endpointSample:
          "https://example.com/schedule?line=AEL&sta=HOK&lang=EN",
        evalRequiredParams: "line required, lang optional",
      }),
    );

    expect(paramRow(html, "line")).toMatch(/required/i);
    expect(paramRow(html, "lang")).not.toMatch(/required/i);
    expect(paramRow(html, "sta")).not.toMatch(/required/i);
  });

  it("shows unknown coverage and freshness with a warn tone", () => {
    const html = stripHtml(
      source({
        coverage: "UNKNOWN",
        freshness: "",
        evalFreshnessEvidence: "",
      }),
    );

    expect(html).toContain('class="eval-warn">UNKNOWN');
    expect(html).toContain('class="eval-warn">Unknown');
  });

  it("does not fabricate a request when the endpoint is missing or not http", () => {
    for (const endpointSample of ["", "ftp://files.example/data", "notes/readme.txt"]) {
      const html = stripHtml(
        source({
          endpointSample,
          accessClarity: "",
          howToStart: "",
          connectionGuide: "",
        }),
      );

      expect(html).not.toContain("ftp://");
      expect(html).not.toContain("https://");
      expect(html).not.toContain("http://");
      expect(html).not.toContain("<a ");
      expect(html).not.toContain("href=");
      expect(html).toContain("Unknown");
    }
  });

  it("does not turn a non-http endpoint into an https link", () => {
    const html = stripHtml(
      source({
        endpointSample: "See https://docs.example/guide",
        accessClarity: "Open GET; BYOK to publisher",
      }),
    );

    expect(html).not.toContain("https://docs.example/guide");
    expect(html).not.toContain("<a ");
    expect(html).not.toContain('href="https:');
    expect(html).toContain("GET");
    expect(html).toContain("Unknown");
  });

  it("keeps the endpoint and parameter names when the chrome is Japanese", () => {
    const html = stripHtml(source(), "ja");
    const ja = getMessages("ja").detail;

    expect(html).toContain(ja.startRequest);
    expect(html).not.toContain("Start a request");
    expect(html).toContain(
      "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php",
    );
    expect(html).toContain("line=AEL");
    expect(html).toContain("sta=HOK");
    expect(paramRow(html, "line")).toContain("AEL");
    expect(html).toContain("No key");
    expect(html).toContain("REST · JSON");
    expect(paramRow(html, "line")).toContain(ja.requiredSuffix.trim());
  });
});

describe("Source detail section order", () => {
  it("places the connect strip before decide, verification, and the long evaluation", () => {
    const html = pageHtml(source());
    const start = html.indexOf("Start a request");
    const decide = html.indexOf("Decide before you connect");
    const recorded = html.indexOf("Access Evaluation · recorded evidence");
    const guidance = html.indexOf("Connection Guidance");
    const access = html.indexOf("Access profile");
    const longEval = html.indexOf("Access Evaluation · no evidence run");
    const publisher = html.indexOf("Publisher endpoint");

    expect(start).toBeGreaterThan(-1);
    expect(start).toBeLessThan(decide);
    expect(decide).toBeLessThan(recorded);
    expect(recorded).toBeLessThan(guidance);
    expect(guidance).toBeLessThan(access);
    expect(access).toBeLessThan(longEval);
    expect(longEval).toBeLessThan(publisher);
    expect(html).toContain(EXAMPLE.replaceAll("&", "&amp;"));
    expect(html).toContain("Curated catalog record");
    expect(html).not.toContain("Illustrative record");
  });

  it("keeps the sample notice and skips the curated verification panel", () => {
    const html = pageHtml(source({ recordKind: "sample" }));

    expect(html).toContain(
      "Illustrative record. Evaluation evidence below is sample-labelled",
    );
    expect(html).not.toContain("Curated catalog record");
    expect(html).not.toContain("Access Evaluation · recorded evidence");
    expect(html.indexOf("Start a request")).toBeLessThan(
      html.indexOf("Decide before you connect"),
    );
    expect(html.indexOf("Decide before you connect")).toBeLessThan(
      html.indexOf("Access Evaluation · no evidence run"),
    );
    expect(html).toContain("Example endpoint · simulated");
  });

  it("keeps the suspended notice and the suspended verification copy", () => {
    const html = pageHtml(
      source({
        verificationSuspendedAt: "2026-11-15T00:00:00.000Z",
      }),
    );

    expect(html).toContain(
      "Suspension does not mean the publisher API is unavailable.",
    );
    expect(html).toContain("Verification suspended — evidence under review");
    expect(html).toContain("This source is currently not Verified.");
    expect(html.indexOf("Start a request")).toBeLessThan(
      html.indexOf("Access Evaluation · recorded evidence"),
    );
    expect(html).toContain("Publisher endpoint");
  });
});
