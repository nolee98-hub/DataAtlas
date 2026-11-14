import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VerificationPanel } from "@/components/VerificationPanel";

function panelHtml() {
  return renderToStaticMarkup(
    createElement(VerificationPanel, {
      trustStatus: "OBSERVED",
      checks: [],
    }),
  );
}

describe("VerificationPanel heading", () => {
  it("labels a curated panel as recorded evidence", () => {
    const html = panelHtml();
    expect(html).toContain("Access Evaluation · recorded evidence");
    expect(html).not.toMatch(/evidence-backed/i);
  });
});
