import { expect, test } from "@playwright/test";

test.describe("Discovery Bridge Access Evaluation", () => {
  test("search → detail shows Access Evaluation and connection guidance from DB", async ({
    page,
  }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Evaluate a source before you connect",
    );
    await expect(page.getByText(/Catalog origin:/i)).toContainText("database");

    await page.getByLabel("Search sources").fill("Hong Kong transport arrivals");
    await page.getByRole("button", { name: /Search sources/i }).click();

    const card = page.getByRole("link", {
      name: /Arrival and Departure Board Feed/i,
    });
    await expect(card).toBeVisible();
    await expect(card.getByText(/App success/i)).toBeVisible();
    await card.click();

    await expect(
      page.getByRole("heading", { name: "Arrival and Departure Board Feed" }),
    ).toBeVisible();
    await expect(
      page.getByText("Access Evaluation · sample fixture"),
    ).toBeVisible();
    await expect(page.getByText("Why this status")).toBeVisible();
    await expect(page.getByText(/Unknown or untested|Overall /i).first()).toBeVisible();
    await expect(page.getByText("Connection Guidance · thin")).toBeVisible();
    await expect(page.getByText(/Sample listing|sample evidence/i).first()).toBeVisible();
    await expect(
      page.getByText(/No key is sent to KnowTheShape|does not store publisher credentials/i).first(),
    ).toBeVisible();
  });

  test("detail explains HTTP vs application for a failing sample run", async ({
    page,
  }) => {
    await page.goto("/en/sources/HK-MOB-002");
    await expect(page.getByText("Access Evaluation · sample fixture")).toBeVisible();
    await expect(page.getByText(/Application success/i).first()).toBeVisible();
    await expect(page.getByText(/Reproducibility · prior runs/i)).toBeVisible();
    await expect(page.getByText(/application:/i).first()).toBeVisible();
  });
});
