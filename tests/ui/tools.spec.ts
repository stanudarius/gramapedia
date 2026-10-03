import { expect, test } from "@playwright/test";

test("each search has one clear button, which empties it", async ({ page }) => {
  for (const [url, searchName, clearName] of [
    ["/dictionar/", "Cuvânt de căutat în dicționar", "Șterge textul de căutare"],
    ["/conjugare/", "Caută sau introdu un verb pentru conjugare", "Șterge căutarea"],
    ["/", "Caută în cardurile gramaticale", "Golește căutarea"],
    ["/dileme/", "Caută în dileme", "Șterge căutarea"],
    ["/grile/", "Caută în grile", "Șterge căutarea"],
  ]) {
    await page.goto(url);
    const input = page.getByRole("searchbox", { name: searchName });
    const clear = page.getByRole("button", { name: clearName });
    await input.fill("a");
    await clear.click();
    await expect(input).toHaveValue("");
    await expect(clear).toHaveCount(0);
  }
});

test("long and empty conjugation input preserve the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/conjugare/");
  for (const value of ["a " + "a".repeat(100), "   ", "a fi"]) {
    await page.locator(".conjugation-input").fill(value);
    await expect(page.locator(".conjugation-hero__title")).toHaveText(value.trim() || "a fi");
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("the searched verb stays in the address without interrupting typing", async ({ page }) => {
  for (const url of ["/conjugare/", "/conjugare/avea/"]) {
    await page.goto(url);
    const input = page.getByRole("searchbox", { name: "Caută sau introdu un verb pentru conjugare" });
    const title = page.locator(".conjugation-hero__title");
    await input.fill("a merge ");
    await expect(page).toHaveURL(/\?q=a\+merge$/);
    await expect(input).toBeFocused();
    await expect(input).toHaveValue("a merge ");
    await page.reload();
    await expect(title).toHaveText("a merge");
    if (url.includes("avea")) await expect(page.getByRole("heading", { level: 1 })).toHaveText("Conjugarea verbului a merge");
    await input.fill("xyzqw");
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/\?q=a\+merge$/);
    await page.goto(url);
    await expect(title).toHaveText(url.includes("avea") ? "a avea" : "a fi");
  }
});

test("a conjugation shows the right person, one mood at a time, and can be copied", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => { document.title = text; } } });
  });
  await page.goto("/conjugare/avea/");
  const present = page.getByRole("list", { name: "Formele timpului Prezent" }).getByRole("listitem");
  await expect(present).toHaveText(["1sgeuam", "2sgtuai", "3sgel / eaare", "1plnoiavem", "2plvoiaveți", "3plei / eleau"]);
  await page.getByRole("button", { name: "Copiază conjugarea" }).click();
  await expect(page.getByRole("button", { name: "Copiat în clipboard!" })).toBeVisible();
  const copied = await page.evaluate(() => document.title);
  for (const text of ["A AVEA", "eu am", "IMPERATIV", "Participiu: avut"]) expect(copied).toContain(text);
  await page.getByRole("button", { name: "Imperativ", exact: true }).click();
  await expect(page.getByRole("heading", { level: 3, name: "Modul Imperativ" })).toBeVisible();
  await expect(present).toHaveCount(0);
  await expect(page.getByText("Forme generate automat.")).toHaveCount(0);
  await page.getByRole("searchbox", { name: "Caută sau introdu un verb pentru conjugare" }).fill("teleporta");
  await expect(page.getByText("Forme generate automat.")).toBeVisible();
});

test("a dictionary search shows safe definitions and tells apart unknown words", async ({ page }) => {
  const html = '<b>MASĂ</b>, <i>mese</i>, s. f. <a href="javascript:alert(1)">vezi</a><img src="x" onerror="document.title=\'rulat\'"><script>document.title="rulat"</script>';
  await page.route("https://dexonline.ro/**", (route) => route.fulfill({
    json: route.request().url().includes("/mas")
      ? { word: "masă", definitions: [{ id: "1", sourceName: "DEX '09", internalRep: "@M&#039;ASĂ,@ #s. f.#", htmlRep: html }] }
      : { word: "necunoscut", definitions: [] },
  }));
  await page.goto("/dictionar/");
  const input = page.getByRole("searchbox", { name: "Cuvânt de căutat în dicționar" });
  await input.fill("masă");
  await input.press("Enter");
  const definition = page.locator(".dictionary-card__content");
  await expect(definition).toContainText("MASĂ, mese, s. f. vezi");
  await expect(definition.locator("img, script, [href^='javascript']")).toHaveCount(0);
  await expect(page).not.toHaveTitle("rulat");
  await input.fill("necunoscut");
  await input.press("Enter");
  await expect(page.getByRole("heading", { name: "Nicio definiție găsită pentru „necunoscut”" })).toBeVisible();
});

test("a failed dictionary search shows a single short message", async ({ page }) => {
  await page.route("https://dexonline.ro/**", (route) => route.fulfill({ status: 503 }));
  await page.goto("/dictionar/");
  await expect(page.locator(".dictionary-feedback")).toHaveText("Definițiile nu sunt disponibile acum");
});

test("refused storage and clipboard access are announced", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException("full", "QuotaExceededError"); };
    Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("denied")) } });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Salvează dilema" }).first().click();
  await expect(page.locator(".grammar-notice")).toContainText("nu a putut fi schimbată");
  await page.getByRole("searchbox", { name: "Caută în cardurile gramaticale" }).fill("creeaza");
  await page.getByRole("button", { name: "Testează-te" }).click();
  const quiz = page.locator(".grammar-quiz");
  await expect(async () => {
    if (await quiz.locator(".grammar-quiz__choice").count()) {
      await quiz.locator(".grammar-quiz__choice").first().click();
      await quiz.getByRole("button", { name: "Verifică răspunsul" }).click();
      await quiz.getByRole("button", { name: /Următoarea|Vezi rezultatul/ }).click();
    }
    await expect(quiz.getByRole("alert")).toContainText("Scorul nu a fost salvat", { timeout: 100 });
  }).toPass();
  await page.goto("/conjugare/avea/");
  await page.getByRole("button", { name: "Copiază conjugarea" }).click();
  await expect(page.locator(".error-note")).toBeVisible();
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
