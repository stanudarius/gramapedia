import { expect, test } from "@playwright/test";

test("dilemma search ignores diacritics, survives Back and can be reset", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/dileme/");
  const input = page.getByRole("searchbox", { name: "Caută în dileme" });
  const cards = page.locator(".related-dilemma-card");
  const total = await cards.count();
  expect(total).toBeGreaterThan(10);
  await input.fill("creeaza");
  await expect(cards.first()).toContainText("creează", { ignoreCase: true });
  const found = await cards.count();
  expect(found).toBeLessThan(10);
  await cards.first().click();
  await expect(page).toHaveURL(/\/dileme\/[a-z-]+\/$/);
  await page.goBack();
  await expect(input).toHaveValue("creeaza");
  await expect(cards).toHaveCount(found);
  await input.fill("zzzz");
  await page.getByRole("button", { name: "Vezi toate dilemele" }).click();
  await expect(cards).toHaveCount(total);
  await expect(page).toHaveURL(/\/dileme\/$/);
});

test("dilemma category and related cards use compact previews and link to the full rule", async ({ page }) => {
  await page.goto("/dileme/categorie/punctuatie/");
  const preview = page.locator('.related-dilemma-card[href="/dileme/virgula-dar/"]');
  await expect(preview.getByRole("heading")).toHaveText("„Am citit, dar nu am memorat” sau „am citit dar nu am memorat”?");
  await expect(preview).toContainText("Forma corectă");
  await expect(preview).not.toContainText("Punctul și virgula");
  await preview.click();
  await expect(page.locator(".knowledge-prose").getByText(/Punctul și virgula/)).toBeVisible();
  const related = page.locator(".knowledge-related-questions");
  await expect(related.locator(".related-dilemma-card").first()).toBeVisible();
  await expect(related.getByText("Corect", { exact: true })).toHaveCount(0);
  await page.goto("/dileme/dilema-li-s-a/");
  await expect(related.getByRole("heading", { name: "I s-a explicat sau is-a explicat?", exact: true })).toBeVisible();
  await expect(related.getByText(/Care este forma corectă/)).toHaveCount(0);
});

test("each link next to a dilemma leads somewhere else", async ({ page }) => {
  await page.goto("/dileme/dilema-datorita-pregatirii/");
  const related = page.locator(".knowledge-related-questions a");
  const pager = page.getByRole("navigation", { name: "Navigare între dileme" });
  await expect(related).toHaveCount(4);
  const relatedUrls = await related.evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  for (const link of await pager.getByRole("link").all()) {
    expect(relatedUrls).not.toContain(await link.getAttribute("href"));
  }

  await page.goto("/dileme/categorie/sintaxa/");
  const filters = page.getByRole("navigation", { name: "Filtrare pe categorii" });
  await expect(filters.getByRole("link", { name: "Sintaxă" })).toHaveCount(0);
  await expect(filters.locator('[aria-current="page"]')).toHaveText("Sintaxă");
  await expect(filters.getByRole("link", { name: "Morfologie" })).toBeVisible();
});
