import { describe, expect, it } from "vitest";
import { decisionFields, evaluationSectionTitle } from "@/lib/decision-profile";
import type { SourceRecord } from "@/lib/types";

type DecisionSource = SourceRecord & {
  evaluationCheckedAt?: string | null;
};

function source(overrides: Partial<DecisionSource> = {}): DecisionSource {
  return {
    id: "TEST-1",
    name: "Test source",
    provider: "Test publisher",
    country: "Hong Kong",
    region: "East Asia",
    category: "Public data",
    access: "Open",
    price: "",
    auth: "",
    coverage: "",
    freshness: "",
    format: "",
    description: "",
    docsUrl: "",
    endpointSample: "",
    icon: "·",
    tags: [],
    recordKind: "sample",
    use: "",
    howToStart: "",
    accessClarity: "",
    docsClarity: "",
    evalHttpNote: "",
    evalAppSuccess: "",
    evalFormatCheck: "",
    evalRequiredParams: "",
    evalFreshnessEvidence: "",
    evalLastChecked: "",
    knownFailure: "",
    connectionGuide: "",
    ...overrides,
  };
}

function byId(
  fields: ReturnType<typeof decisionFields>,
  id: string,
) {
  return fields.find((field) => field.id === id);
}

describe("evaluationSectionTitle", () => {
  it("does not call a sample fixture evidence-backed", () => {
    expect(evaluationSectionTitle("sample")).toBe(
      "Access Evaluation · sample fixture",
    );
    expect(evaluationSectionTitle("sample")).not.toMatch(/evidence-backed/i);
  });

  it("calls a curated run recorded evidence", () => {
    expect(evaluationSectionTitle("curated")).toBe(
      "Access Evaluation · recorded evidence",
    );
  });
});

describe("decisionFields", () => {
  it("maps blank access, docs clarity, coverage, and freshness evidence to Unknown", () => {
    const fields = decisionFields(
      source({
        accessClarity: "  ",
        docsClarity: "",
        coverage: "",
        evalFreshnessEvidence: "",
      }),
      "detail",
    );

    for (const id of [
      "accessClarity",
      "docsClarity",
      "coverage",
      "freshnessEvidence",
    ]) {
      expect(byId(fields, id)).toMatchObject({
        value: "Unknown",
        tone: "warn",
      });
    }
  });

  it("says Licence unknown when notes and url are blank", () => {
    const licence = byId(decisionFields(source(), "detail"), "licence");
    expect(licence).toMatchObject({
      value: "Licence unknown",
      tone: "warn",
    });
    expect(licence?.href).toBeUndefined();
  });

  it("emits no docs href when docsUrl is empty", () => {
    const docs = byId(decisionFields(source({ docsUrl: "" }), "detail"), "docs");
    expect(docs).toMatchObject({ value: "Unknown", tone: "warn" });
    expect(docs?.href).toBeUndefined();
  });

  it("links publisher docs only to a url already on the record", () => {
    const docs = byId(
      decisionFields(
        source({ docsUrl: "https://publisher.example/docs" }),
        "detail",
      ),
      "docs",
    );
    expect(docs).toMatchObject({
      value: "https://publisher.example/docs",
      href: "https://publisher.example/docs",
    });
  });

  it("never emits href on the card and shows the five decision concerns", () => {
    const fields = decisionFields(
      source({
        docsUrl: "https://publisher.example/docs",
        licenceUrl: "https://publisher.example/terms",
        licenceNotes: "See publisher terms",
        howToStart: "Read the publisher page.",
        accessClarity: "Key required.",
        docsClarity: "Steps summarised.",
        coverage: "City-wide",
        evalLastChecked: "Sample label · 2026-11-12",
      }),
      "card",
    );

    expect(fields.map((field) => field.id)).toEqual([
      "howToStart",
      "accessClarity",
      "docsClarity",
      "licence",
      "coverage",
    ]);
    for (const field of fields) {
      expect(field).not.toHaveProperty("href");
    }
    expect(byId(fields, "licence")?.value).toBe("See publisher terms");
    expect(byId(fields, "evidence")).toBeUndefined();
  });

  it("rejects non-http docs and licence urls as href", () => {
    const fields = decisionFields(
      source({
        docsUrl: "javascript:alert(1)",
        licenceUrl: "ftp://publisher.example/terms",
        licenceNotes: "See terms",
      }),
      "detail",
    );
    expect(byId(fields, "docs")?.href).toBeUndefined();
    expect(byId(fields, "licence")?.href).toBeUndefined();
    expect(byId(fields, "licence")?.value).toBe("See terms");
  });

  it("uses ledger checked time for curated evidence and not sample evalLastChecked", () => {
    const curated = byId(
      decisionFields(
        source({
          recordKind: "curated",
          evalLastChecked: "operator sealed observation",
          evaluationCheckedAt: "2026-11-10T00:00:00.000Z",
        }),
        "detail",
      ),
      "evidence",
    );
    expect(curated?.value).toBe("2026-11-10T00:00:00.000Z");

    const missing = byId(
      decisionFields(
        source({
          recordKind: "curated",
          evalLastChecked: "operator sealed observation",
          evaluationCheckedAt: null,
        }),
        "detail",
      ),
      "evidence",
    );
    expect(missing).toMatchObject({
      value: "No ledger evaluation",
      tone: "warn",
    });
  });

  it("omits knownFailure when blank", () => {
    const fields = decisionFields(source({ knownFailure: "   " }), "detail");
    expect(byId(fields, "knownFailure")).toBeUndefined();
  });

  it("includes knownFailure when set", () => {
    const failure = byId(
      decisionFields(
        source({ knownFailure: "Portal HTML mistaken for CSV." }),
        "detail",
      ),
      "knownFailure",
    );
    expect(failure).toMatchObject({
      value: "Portal HTML mistaken for CSV.",
    });
  });

  it("uses licence notes without a link when no url is set", () => {
    const licence = byId(
      decisionFields(source({ licenceNotes: "CC BY 4.0" }), "detail"),
      "licence",
    );
    expect(licence).toMatchObject({ value: "CC BY 4.0" });
    expect(licence?.href).toBeUndefined();
  });

  it("names the publisher page when only a licence url is set", () => {
    const licence = byId(
      decisionFields(
        source({ licenceUrl: "https://publisher.example/terms" }),
        "detail",
      ),
      "licence",
    );
    expect(licence).toMatchObject({
      value: "Licence terms on publisher page",
      href: "https://publisher.example/terms",
    });
  });

  it("keeps licence notes and the existing url when both are set", () => {
    const licence = byId(
      decisionFields(
        source({
          licenceNotes: "See publisher terms",
          licenceUrl: "https://publisher.example/terms",
        }),
        "detail",
      ),
      "licence",
    );
    expect(licence).toMatchObject({
      value: "See publisher terms",
      href: "https://publisher.example/terms",
    });
  });

  it("appends caller chips and still strips href on the card", () => {
    const fields = decisionFields(
      source({
        howToStart: "Read the publisher page.",
        accessClarity: "Key required.",
        docsClarity: "ok",
        coverage: "City-wide",
        evalLastChecked: "Sample label · 2026-11-12",
        docsUrl: "https://publisher.example/docs",
      }),
      "card",
      {
        appSuccess: "Fail",
        required: "  ",
        format: "JSON",
      },
    );
    expect(fields.map((field) => field.id)).toEqual([
      "howToStart",
      "accessClarity",
      "docsClarity",
      "licence",
      "coverage",
      "appSuccess",
      "format",
    ]);
    for (const field of fields) {
      expect(field).not.toHaveProperty("href");
    }
  });

  it("keeps illustrative wording instead of replacing it", () => {
    const wording = "Illustrative: open access, no key.";
    const clarity = byId(
      decisionFields(source({ accessClarity: wording }), "detail"),
      "accessClarity",
    );
    expect(clarity?.value).toBe(wording);
  });
});
