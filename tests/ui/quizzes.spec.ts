import { expect, test } from "@playwright/test";

test("quizzes are found by number or by words, and the search can be reset", async ({ page }) => {
  await page.goto("/grile/");
  const input = page.getByRole("searchbox", { name: "Caută în grile" });
  const cards = page.locator(".knowledge-question-card__overlay-link");
  const total = await cards.count();
  await input.fill("GRI-008");
  await expect(cards).toHaveCount(1);
  await expect(cards).toHaveAttribute("href", "/grile/GRI-008/");
  await input.fill("nehotarat, articol");
  await expect(cards.first()).toBeVisible();
  expect(await cards.count()).toBeLessThan(total);
  await input.fill("zzzznonexistent");
  await expect(page.getByRole("heading", { name: "Nicio întrebare găsită" })).toBeVisible();
  await page.getByRole("button", { name: "Resetează filtrele" }).click();
  await expect(input).toHaveValue("");
  await expect(cards).toHaveCount(total);
});

test("quizzes opened from a search continue with its results", async ({ page }) => {
  await page.goto("/grile/");
  await page.getByRole("searchbox", { name: "Caută în grile" }).fill("subiect inclus");
  const cards = page.locator(".knowledge-question-card__overlay-link");
  await expect(cards).not.toHaveCount(0);
  await expect.poll(() => cards.count()).toBeLessThan(100);
  const hrefs = await cards.evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  expect(hrefs.length).toBeGreaterThan(1);
  await cards.first().click();
  const pager = page.getByRole("navigation", { name: "Navigare între grile" });
  await expect(pager).toContainText(`Căutare „subiect inclus”: 1 din ${hrefs.length}`);
  await expect(pager.getByRole("link", { name: /Următoarea/ })).toHaveAttribute("href", hrefs[1]!);
});

test("a topic list has no category filter and the pager stops at the first quiz", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/grile/node/FON-001/");
  await expect(page.getByRole("group", { name: "Filtrează după categorie" })).toHaveCount(0);
  await expect(page.getByRole("searchbox", { name: "Caută în grile" })).toBeVisible();
  await expect(page.getByRole("status")).toContainText("întrebări");
  await expect(page.locator(".knowledge-question-card__category")).toHaveCount(0);
  await page.goto("/grile/GRI-001/");
  const pager = page.getByRole("navigation", { name: "Navigare între grile" });
  await expect(pager.getByRole("link")).toHaveCount(1);
  await expect(pager.getByRole("link")).toHaveAttribute("href", "/grile/GRI-002/");
  await page.goto("/grile/GRI-002/");
  await expect(pager.getByRole("link")).toHaveCount(2);
});

test("quizzes opened from a filtered list continue on that topic and lead back to it", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/grile/");
  const verb = page.getByRole("button", { name: "Verbul", exact: true });
  await verb.click();
  await expect(page.getByRole("status")).toBeInViewport();
  await expect(page).toHaveURL(/\?categorie=Verbul$/);
  const cards = page.locator(".knowledge-question-card__overlay-link");
  const total = await cards.count();
  const second = await cards.nth(1).getAttribute("href");
  await cards.first().click();
  const pager = page.getByRole("navigation", { name: "Navigare între grile" });
  await expect(pager).toContainText(`Verbul: 1 din ${total}`);
  await pager.getByRole("link", { name: /Următoarea/ }).click();
  await expect(page).toHaveURL(new RegExp(`${second}$`));
  await expect(pager).toContainText(`2 din ${total}`);
  await page.goBack();
  await page.goBack();
  await expect(verb).toHaveAttribute("aria-pressed", "true");
  await expect(cards).toHaveCount(total);
});

test("quiz radio keys select without grading and retry restores focus", async ({ page }) => {
  await page.goto("/grile/GRI-001/");
  const prompt = await page.locator(".question-practice__prompt").innerText();
  await expect(page.getByText(prompt, { exact: true })).toHaveCount(1);
  const radios = page.getByRole("radio");
  const submit = page.getByRole("button", { name: "Verifică răspunsul" });
  await expect(submit).toBeDisabled();
  await radios.first().focus();
  await page.keyboard.press("ArrowDown");
  await expect(radios.nth(1)).toBeFocused();
  await expect(radios.nth(1)).toBeChecked();
  await expect(page.locator(".question-practice__feedback")).toHaveCount(0);
  await page.keyboard.press("ArrowUp");
  await expect(radios.first()).toBeChecked();
  await page.keyboard.press("ArrowUp");
  await expect(radios.last()).toBeChecked();
  await page.keyboard.press("Tab");
  await expect(submit).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".question-practice__feedback")).toBeFocused();
  await expect(radios.first()).toBeDisabled();
  await page.getByRole("button", { name: "Încearcă din nou" }).click();
  await expect(radios.first()).toBeFocused();
  await expect(submit).toBeDisabled();
  await page.locator(".question-practice__option").nth(1).click();
  await expect(radios.nth(1)).toBeChecked();
  await expect(page.locator(".question-practice__feedback")).toHaveCount(0);
  await submit.click();
  await expect(page.locator(".question-practice__feedback")).toBeVisible();
});

test("grading shows the right answer and its explanation", async ({ page }) => {
  await page.goto("/grile/GRI-323/");
  const feedback = page.locator(".question-practice__feedback");
  await expect(feedback).toHaveCount(0);
  const answer = page.locator(".question-practice__answer");
  await expect(answer.locator("p")).toBeHidden();
  await answer.locator("summary").click();
  await expect(answer.locator("p")).toContainText("Unui este articol nehotărât");
  await page.locator(".question-practice__option").first().click();
  await page.getByRole("button", { name: "Verifică răspunsul" }).click();
  await expect(answer).toHaveCount(0);
  await expect(feedback).toContainText("Varianta corectă este D");
  await expect(feedback).toContainText("Unui este articol nehotărât");
  await page.getByRole("button", { name: "Încearcă din nou" }).click();
  await expect(feedback).toHaveCount(0);
  await page.locator(".question-practice__option").last().click();
  await page.getByRole("button", { name: "Verifică răspunsul" }).click();
  await expect(feedback).toContainText("Răspuns corect!");
  await expect(feedback).toContainText("Unui este articol nehotărât");
});
