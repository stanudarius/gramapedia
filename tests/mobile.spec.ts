import { test, expect } from "@playwright/test";

for (const width of [320, 375, 820, 980]) {
  test(`menu remains usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 360 });
    await page.goto("/");
    for (let attempt = 0; attempt < 3; attempt++) {
      await page.getByLabel("Deschide meniul", { exact: true }).click();
      const close = page.getByLabel("Închide meniul", { exact: true });
      await expect(close).toBeVisible();
      await expect.poll(() => page.locator(".mobile-nav nav").evaluate(element =>
        element.getBoundingClientRect().bottom <= innerHeight + 1
      )).toBe(true);
      await close.click();
    }
    await page.getByLabel("Deschide meniul", { exact: true }).click();
    await page.keyboard.press("Escape");
    await expect(page.locator(".mobile-nav")).not.toHaveAttribute("open", "");
    await page.getByLabel("Deschide meniul", { exact: true }).click();
    await page.setViewportSize({ width: 1200, height: 900 });
    await expect(page.locator(".mobile-nav")).not.toHaveAttribute("open", "");
    await page.setViewportSize({ width, height: 360 });
    await page.getByLabel("Deschide meniul", { exact: true }).click();
    await page.locator(".mobile-nav__cta").click();
    await expect(page.locator(".mobile-nav")).not.toHaveAttribute("open", "");
  });
}

test("long and empty conjugation input preserve the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/conjugare/");
  for (const value of ["a " + "a".repeat(100), "   ", "a fi"]) {
    await page.locator(".conjugation-input").fill(value);
    await expect(page.locator(".conjugation-hero__title")).toHaveText(value.trim() || "a fi");
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("empty quiz search can be reset", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/grile/");
  await page.getByRole("textbox", { name: "Caută în grile" }).fill("zzzznonexistent");
  await expect(page.getByRole("heading", { name: "Nicio întrebare găsită" })).toBeVisible();
  await page.getByRole("button", { name: "Resetează filtrele" }).click();
  await expect(page.getByRole("textbox", { name: "Caută în grile" })).toHaveValue("");
  await expect(page.locator(".knowledge-question-card").first()).toBeVisible();
});

for (const width of [320, 768, 1440]) {
  test(`page families fit ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const url of ["/", "/dileme/", "/dileme/apropii-sau-apropi/", "/teorie/LES-S1-01/",
      "/dileme/categorie/morfologie/", "/grile/node/LES-S18-CI-02/", "/grile/node/SES-S21-CAU/",
      "/grile/GRI-001/", "/conjugare/avea/", "/dictionar/", "/dictionar/pleonasm/"]) {
      await page.goto(url);
      await expect(page.locator("h1")).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), url).toBe(true);
    }
  });
}

test("feature card accents stay clear of wrapped copy", async ({ page }) => {
  for (const width of [320, 568, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const gaps = await page.locator(".feature-card").evaluateAll(cards => cards.map(card => {
      const text = card.querySelector("p:not(.eyebrow)");
      const line = card.querySelector(".feature-card__line");
      return text && line ? line.getBoundingClientRect().top - text.getBoundingClientRect().bottom : -1;
    }));
    expect(gaps.length).toBeGreaterThan(0);
    for (const gap of gaps) expect(gap, `Decoration gap at ${width}px`).toBeGreaterThanOrEqual(24);
  }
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


test("revised answer key and explanation agree after grading on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/grile/GRI-323/");
  const feedback = page.locator(".question-practice__feedback");
  await expect(feedback).toHaveCount(0);
  await page.locator(".question-practice__option").first().click();
  await page.getByRole("button", { name: "Verifică răspunsul" }).click();
  await expect(feedback).toContainText("Varianta corectă este D");
  await expect(feedback).toContainText("Unui este articol nehotărât");
  await page.getByRole("button", { name: "Încearcă din nou" }).click();
  await expect(feedback).toHaveCount(0);
  await page.locator(".question-practice__option").last().click();
  await page.getByRole("button", { name: "Verifică răspunsul" }).click();
  await expect(feedback).toContainText("Răspuns corect!");
  await expect(feedback).toContainText("Unui este articol nehotărât");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

for (const viewport of [{ width: 320, height: 568 }, { width: 1440, height: 600 }]) {
  test(`numeral card fits without scrolling at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const deck = page.getByRole("region", { name: "Dileme gramaticale și reguli" });
    const position = page.locator(".grammar-scroll__position");
    await deck.press("ArrowRight");
    await expect(position).toHaveText(/^02/);
    await deck.press("ArrowLeft");
    await expect(position).toHaveText(/^01/);
    await page.getByRole("searchbox", { name: "Caută în cardurile gramaticale" }).fill("cincizeci și una de universități");
    await expect(position).toHaveText("01 / 01");
    await expect(deck.locator(".answer-title")).toHaveText("cincizeci și una de universități");
    await expect(deck.locator(".knowledge-prose")).toContainText("cu substantive feminine");
    await expect(deck.locator(".example-list p")).toHaveCount(1);
    await expect.poll(() => deck.evaluate(element => element.scrollHeight - element.clientHeight)).toBeLessThanOrEqual(1);
    await expect(deck.locator(".dilemma-panel__answer")).toHaveJSProperty("scrollTop", 0);
    await deck.getByRole("link").click();
    await expect(page).toHaveURL(/\/dileme\/cincizeci-si-una\/$/);
    await expect(page.locator(".knowledge-prose .knowledge-prose li")).toHaveCount(4);
    await expect(page.getByText("Douăzeci și una de persoane au răspuns afirmativ la chestionar.", { exact: true })).toBeVisible();
  });
}

test("dilemma category and related cards use compact previews and link to the full rule", async ({ page }) => {
  await page.goto("/dileme/categorie/punctuatie/");
  const preview = page.locator('.related-dilemma-card[href="/dileme/virgula-dar/"]');
  await expect(preview.getByRole("heading")).toHaveText("«Am citit, dar nu am memorat» sau «am citit dar nu am memorat»?");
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


test("learning navigation keeps filters and links that have distinct destinations", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/grile/node/FON-001/");
  await expect(page.locator(".learning-header a[href='/']")).toHaveCount(1);
  await expect(page.getByRole("group", { name: "Filtrează după categorie" })).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: "Caută în grile" })).toBeVisible();
  await expect(page.getByRole("status")).toContainText("întrebări");
  await expect(page.locator(".knowledge-question-card__category")).toHaveCount(0);
  await page.goto("/grile/GRI-001/");
  const pager = page.getByRole("navigation", { name: "Navigare între grile" });
  await expect(pager.getByRole("link")).toHaveCount(1);
  await expect(pager.getByRole("link")).toHaveAttribute("href", "/grile/GRI-002/");
  await page.goto("/grile/GRI-002/");
  await expect(pager.getByRole("link")).toHaveCount(2);
  await page.goto("/teorie/LES-S1-01/");
  await expect(page.getByRole("heading", { name: "Grile asociate" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Toate grilele temei" })).toBeVisible();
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

test("dictionary, conjugation and dilemmas each use one search clear control", async ({ page }) => {
  for (const [url, searchName, clearName] of [
    ["/dictionar/", "Cuvânt de căutat în dicționar", "Șterge textul de căutare"],
    ["/conjugare/", "Caută sau introdu un verb pentru conjugare", "Șterge căutarea"],
    ["/", "Caută în cardurile gramaticale", "Golește căutarea"],
  ]) {
    await page.goto(url);
    const input = page.getByRole("searchbox", { name: searchName });
    const clear = page.getByRole("button", { name: clearName });
    await input.fill("a");
    await expect(clear).toHaveCount(1);
    const hidesNativeClear = await input.evaluate((element) => {
      const hidesCancelButton = (rule: CSSRule): boolean => {
        if (rule instanceof CSSStyleRule) {
          const suffix = "::-webkit-search-cancel-button";
          return rule.selectorText.endsWith(suffix) &&
            element.matches(rule.selectorText.slice(0, -suffix.length)) &&
            rule.style.display === "none";
        }
        return rule instanceof CSSGroupingRule && Array.from(rule.cssRules).some(hidesCancelButton);
      };
      return Array.from(document.styleSheets).some((sheet) => Array.from(sheet.cssRules).some(hidesCancelButton));
    });
    expect(hidesNativeClear).toBe(true);
    await clear.click();
    await expect(input).toHaveValue("");
    await expect(clear).toHaveCount(0);
  }
});

test("verb recommendations and dilemma navigation have unique destinations", async ({ page }) => {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/conjugare/");
    await expect(page.getByText("Sugestii rapide:", { exact: true })).toHaveCount(0);
    const catalog = page.getByRole("region", { name: "Verbe frecvente și capcane DOOM3" });
    await expect(catalog.getByRole("link", { name: "a cânta", exact: true })).toHaveCount(1);
    await expect(page.locator("a[href='/conjugare/canta/']")).toHaveCount(1);
    await catalog.getByRole("link", { name: "a cânta", exact: true }).click();
    await expect(page).toHaveURL(/\/conjugare\/canta\/$/);
    await expect(page.getByRole("region", { name: "Alte verbe căutate frecvent" })).toBeVisible();
    await expect(page.getByText("Sugestii rapide:", { exact: true })).toHaveCount(0);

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
  }
});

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
  const cases = lesson.locator(":scope > ol > li");
  await expect(cases).toHaveCount(4);
  await expect(cases.first().locator("strong")).toHaveText("Cazul Nominativ");
  await expect(cases.first()).not.toContainText("**");

  await page.goto("/teorie/SES-S1/");
  await expect(lesson.getByRole("heading", { name: "Alfabetul limbii române", level: 2 })).toBeVisible();
  await expect(lesson.getByRole("heading", { name: /literele alfabetului limbii române/i, level: 3 })).toBeVisible();
});

test("tables in theory scroll within the lesson on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/teorie/MOR-006/");
  const tableRegion = page.getByRole("region", { name: "Tabel", exact: true }).first();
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

test("the account page offers registration or sign-out according to the session", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const sessionUrl = "**/api/cont/";
  await page.route(sessionUrl, route => route.fulfill({ json: { account: null } }));
  await page.goto("/cont/");
  await expect(page.getByRole("heading", { name: "Contul meu" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Creează un cont" }))
    .toBeVisible();
  await expect(page.locator("form").filter({ hasText: "Creează un cont" }))
    .toHaveAttribute("action", "/api/cont/inregistrare/");
  await expect(page.getByRole("button", { name: "Conectare", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.unroute(sessionUrl);
  await page.route(sessionUrl, route => route.fulfill({ json: { account: { email: "elev@example.test" } } }));
  await page.reload();
  await expect(page.getByText("Conectat ca elev@example.test.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Deconectare" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Creează un cont" })).toHaveCount(0);
});
