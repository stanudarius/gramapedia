import { expect, test } from "@playwright/test";

test("the homepage explains how the club works where the link says so", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Vezi cum lucrăm" }).click();
  await expect(page.locator("#process-title")).toBeInViewport();
});

test("searching the deck leads to the full rule", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const deck = page.getByRole("region", { name: "Dileme gramaticale și reguli" });
  await page.getByRole("searchbox", { name: "Caută în cardurile gramaticale" }).fill("cincizeci și una de universități");
  await expect(page.locator(".grammar-scroll__position")).toHaveText("01 / 01");
  await expect(deck.locator(".answer-title")).toHaveText("cincizeci și una de universități");
  await deck.getByRole("link").click();
  await expect(page).toHaveURL(/\/dileme\/cincizeci-si-una\/$/);
  await expect(page.locator(".knowledge-prose .knowledge-prose li")).toHaveCount(4);
});

test("all homepage dilemma cards fit the deck at narrow widths and short heights", async ({ page }) => {
  await page.goto("/");
  const deck = page.locator(".grammar-scroll");
  await expect(deck.locator(".grammar-card").first()).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  for (const width of [320, 375, 680, 681, 820, 981, 1440]) {
    await page.setViewportSize({ width, height: 568 });
    const oversized = await deck.evaluate(element => Array.from(element.querySelectorAll(".grammar-card"))
      .filter(card => card.getBoundingClientRect().height > element.clientHeight + 1 || card.scrollWidth > card.clientWidth + 1)
      .map(card => card.querySelector("a")?.getAttribute("href")));
    expect(oversized, `Cards exceeding the deck at ${width}px`).toEqual([]);
  }
});

test("dilemma deck counts repeated arrow keys and keeps one card in the tab order", async ({ page }) => {
  await page.goto("/");
  const deck = page.getByRole("region", { name: "Dileme gramaticale și reguli" });
  await deck.focus();
  for (let press = 0; press < 3; press++) await page.keyboard.press("ArrowRight");
  await expect(page.locator(".grammar-scroll__position")).toHaveText(/^04/);
  await expect(deck.locator("a:not([tabindex='-1'])")).toHaveCount(1);
});

test("dilemmas can be saved and removed from either view", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const controls = page.getByRole("group", { name: "Comenzi dileme" });
  const bookmark = page.getByRole("button", { name: "Salvează dilema" }).first();
  await expect(controls.getByRole("button")).toHaveCount(2);
  await expect(bookmark).toHaveAttribute("aria-pressed", "false");
  await bookmark.click();
  await expect(bookmark).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(bookmark).toHaveAttribute("aria-pressed", "true");
  await bookmark.press("Space");
  await expect(bookmark).toHaveAttribute("aria-pressed", "false");
  await bookmark.click();
  await page.getByRole("searchbox", { name: "Caută în cardurile gramaticale" }).fill("fărărezultat123");
  await controls.getByRole("button", { name: "Carduri salvate: 1" }).click();
  await expect(page.getByRole("heading", { name: "Niciun card salvat nu se potrivește." })).toBeVisible();
  await page.getByRole("button", { name: "Resetează filtrele" }).click();
  await expect(page.getByRole("button", { name: "Salvează dilema" })).toHaveCount(1);
  await bookmark.click();
  await expect(page.getByRole("heading", { name: "Nu ai carduri salvate încă." })).toBeVisible();
  const allCards = page.getByRole("button", { name: "Vezi toate cardurile" });
  await expect(allCards).toBeFocused();
  await allCards.press("Enter");
  await expect(controls.getByRole("button", { name: "Carduri salvate: 0" })).toBeDisabled();
  await controls.getByRole("button", { name: "Testează-te" }).click();
  await expect(controls).toHaveCount(0);
  await expect(page.getByRole("radiogroup", { name: "Alege răspunsul" })).toBeVisible();
  await page.getByRole("button", { name: "Înapoi la carduri" }).click();
  await expect(controls.getByRole("button")).toHaveCount(2);
});

test("homepage category strip pauses on hover and keyboard focus without an extra control", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const strip = page.getByRole("navigation", { name: "Categorii de dileme" });
  const track = strip.locator(".grammar-marquee__track");
  await expect(strip.getByRole("link")).toHaveCount(5);
  await expect(strip.getByRole("button")).toHaveCount(0);
  await expect(track).toHaveCSS("animation-name", "grammar-marquee");
  await strip.hover();
  await expect(track).toHaveCSS("animation-play-state", "paused");
  await strip.getByRole("link").first().focus();
  await expect(track).toHaveCSS("animation-name", "none");
  await page.locator(":focus").evaluate(el => (el as HTMLElement).blur());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(track).toHaveCSS("animation-name", "none");
});

test("homepage category strip scrolls manually on touch screens", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  try {
    await page.goto("/");
    const strip = page.getByRole("navigation", { name: "Categorii de dileme" });
    const window = strip.locator(".grammar-marquee__window");
    await expect(strip.locator(".grammar-marquee__track")).toHaveCSS("animation-name", "none");
    await expect(window).toHaveCSS("overflow-x", "auto");
    await window.evaluate(el => { el.scrollLeft = el.scrollWidth; });
    await expect.poll(() => window.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
    await strip.getByRole("link", { name: "Dileme de punctuație" }).tap();
    await expect(page).toHaveURL(/\/dileme\/categorie\/punctuatie\/$/);
  } finally {
    await page.close();
  }
});

test("homepage quiz keeps focus and grades only on request", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Testează-te" }).click();
  const quiz = page.locator(".grammar-quiz");
  await expect(quiz.locator("h3")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(quiz.getByRole("radio").first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(quiz.getByRole("radio").nth(1)).toBeChecked();
  await expect(quiz.locator(".grammar-quiz__feedback")).toHaveCount(0);
  await quiz.getByRole("button", { name: "Verifică răspunsul" }).click();
  await expect(quiz.locator(".grammar-quiz__feedback")).toBeFocused();
  await expect(quiz.getByText("(răspunsul corect)")).toHaveCount(1);
  await expect(quiz.getByRole("radio").first()).toBeDisabled();
  await quiz.getByRole("button", { name: "Următoarea" }).click();
  await expect(quiz.locator("h3")).toBeFocused();
  await expect(quiz.locator(".grammar-quiz__counter")).toHaveText(/^02/);
  await quiz.getByRole("button", { name: "Înapoi la carduri" }).click();
  const resume = page.getByRole("button", { name: /^Continuă testul \(1\/\d+\)$/ });
  await expect(resume).toBeFocused();
  await page.reload();
  await resume.click();
  await expect(quiz.locator(".grammar-quiz__counter")).toHaveText(/^02/);
  await expect(quiz).toContainText("Ai reluat testul de unde ai rămas");
  await quiz.getByRole("button", { name: "Ia testul de la capăt" }).click();
  await expect(quiz.locator(".grammar-quiz__counter")).toHaveText(/^01/);
  await expect(quiz.locator("h3")).toBeFocused();
  await quiz.getByRole("button", { name: "Înapoi la carduri" }).click();
  await expect(page.getByRole("button", { name: "Testează-te" })).toBeFocused();
});

test("next home quiz question is in view on a phone and the choice stands out", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  await page.getByRole("button", { name: "Testează-te" }).click();
  const quiz = page.locator(".grammar-quiz");
  for (let step = 0; step < 3; step++) {
    const choice = quiz.locator(".grammar-quiz__choice").first();
    await choice.click();
    await expect(choice).toHaveCSS("font-weight", "700");
    await quiz.getByRole("button", { name: "Verifică răspunsul" }).click();
    await quiz.getByRole("button", { name: "Următoarea" }).click();
    await expect(quiz.getByRole("heading")).toBeFocused();
    await expect(quiz.getByRole("heading")).toBeInViewport({ ratio: 1 });
  }
});

test("a short quiz resumes with its score, then forgets the finished run", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox", { name: "Caută în cardurile gramaticale" }).fill("DOOM");
  const start = page.getByRole("button", { name: "Testează-te" });
  const quiz = page.locator(".grammar-quiz");
  await start.click();
  const total = Number((await quiz.locator(".grammar-quiz__counter").innerText()).split("/")[1]);
  expect(total).toBeGreaterThan(1);
  expect(total).toBeLessThan(40);
  let correct = 0;
  for (let index = 0; index < total; index++) {
    await quiz.locator(".grammar-quiz__choice").first().click();
    await quiz.getByRole("button", { name: "Verifică răspunsul" }).click();
    correct += await quiz.locator(".grammar-quiz__feedback.is-correct").count();
    if (index === 0) {
      await quiz.getByRole("button", { name: "Înapoi la carduri" }).click();
      await page.getByRole("button", { name: `Continuă testul (1/${total})` }).click();
      continue;
    }
    await quiz.getByRole("button", { name: /Următoarea|Vezi rezultatul/ }).click();
  }
  await expect(quiz.getByRole("heading")).toContainText(`Ai obținut ${correct} din ${total}`);
  await quiz.getByRole("button", { name: "Vezi cardurile" }).click();
  await expect(start).toBeVisible();
});
