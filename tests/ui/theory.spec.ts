import { expect, test } from "@playwright/test";

test("theory keeps nested examples and inline emphasis in their source order", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/teorie/LES-S1-02/");
  const lesson = page.locator(".knowledge-reading .knowledge-prose");
  await expect(lesson.getByRole("heading", { name: /valorile multiple ale literelor/i, level: 2 })).toBeVisible();
  const values = lesson.locator(":scope > ol").filter({ hasText: "Litera I" });
  await expect(values.locator(":scope > li")).toHaveCount(2);
  const examples = values.locator(":scope > li").first().locator(":scope > ul > li");
  await expect(examples).toHaveCount(4);
  await expect(examples.first()).toContainText("Vocală deplină");
  await expect(examples.first().locator("em").first()).toHaveText("vi-ne");

  await page.goto("/teorie/LES-S12-03/");
  const interrogative = lesson.locator("strong > em").filter({ hasText: "Cine?" }).first();
  await expect(interrogative).toBeVisible();
  await expect(interrogative).toHaveText("Cine?");

  await page.goto("/teorie/LES-S8-03/");
  const cases = lesson.locator(":scope > ol").first().locator(":scope > li");
  await expect(cases).toHaveCount(3);
  await expect(cases.first().locator("strong").first()).toHaveText("Acuzativ:");
  for (const url of ["/teorie/LES-S8-03/", "/teorie/LES-S9-ART-01/", "/teorie/LES-S9-ART-02/"]) {
    await page.goto(url);
    await expect(lesson).toBeVisible();
    await expect(lesson).not.toContainText("**");
  }

  await page.goto("/teorie/SES-S1/");
  await expect(lesson.getByRole("heading", { name: "Alfabetul limbii române", level: 2 })).toBeVisible();
  await expect(lesson.getByRole("heading", { name: /literele alfabetului/i, level: 3 })).toBeVisible();
});

test("tables in theory scroll within the lesson on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/teorie/MOR-006/");
  const tableRegion = page.getByRole("region", { name: /^Tabel: Persoana/ }).first();
  await expect(tableRegion.getByRole("columnheader").first()).toHaveText("Persoana");
  await tableRegion.focus();
  await expect(tableRegion).toBeFocused();
  await tableRegion.press("ArrowRight");
  await expect.poll(() => tableRegion.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  await expect.poll(() => tableRegion.evaluate(element => ({
    tableOverflows: element.scrollWidth > element.clientWidth,
    pageFits: document.documentElement.scrollWidth <= window.innerWidth,
  }))).toEqual({ tableOverflows: true, pageFits: true });
});

test("long lessons have a contents list whose links reach the sections", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/teorie/MOR-006/");
  await page.getByText("Cuprins", { exact: false }).first().click();
  const contents = page.getByRole("navigation", { name: "Cuprinsul lecției" });
  await contents.getByRole("link", { name: "C. Modurile verbului" }).click();
  await expect(page.getByRole("heading", { name: "C. MODURILE VERBULUI" })).toBeInViewport();
  for (const url of ["/teorie/MOR-006/", "/teorie/SES-S21-CAU/", "/teorie/SES-S3/"]) {
    await page.goto(url);
    const problems = await page.evaluate(() => {
      const ids = Array.from(document.querySelectorAll("[id]"), (element) => element.id);
      const missing = Array.from(document.querySelectorAll<HTMLAnchorElement>(".knowledge-toc a"), (link) => link.hash.slice(1))
        .filter((id) => !document.getElementById(id));
      return [...missing, ...ids.filter((id, index) => ids.indexOf(id) !== index)];
    });
    expect(problems, url).toEqual([]);
  }
  await page.goto("/teorie/LES-S23-02/");
  await expect(page.locator(".knowledge-toc")).toHaveCount(0);
});

test("lessons lead to their quizzes", async ({ page }) => {
  await page.goto("/teorie/LES-S1-01/");
  await expect(page.getByRole("heading", { name: "Grile asociate" })).toBeVisible();
  const title = await page.getByRole("heading", { level: 1 }).innerText();
  await page.locator(".knowledge-question-card__overlay-link").first().click();
  await expect(page.getByRole("navigation", { name: "Navigare între grile" })).toContainText(`${title}: 1 din `);
  await page.goBack();
  await page.getByRole("link", { name: "Toate grilele temei" }).click();
  await expect(page.locator(".knowledge-question-card").first()).toBeVisible();
});
