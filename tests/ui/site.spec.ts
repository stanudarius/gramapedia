import { expect, test } from "@playwright/test";

for (const width of [320, 980]) {
  test(`menu remains usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 360 });
    await page.goto("/");
    await page.getByLabel("Deschide meniul", { exact: true }).click();
    const close = page.getByLabel("Închide meniul", { exact: true });
    await expect(close).toBeVisible();
    await expect.poll(() => page.locator(".mobile-nav nav").evaluate(element =>
      element.getBoundingClientRect().bottom <= innerHeight + 1
    )).toBe(true);
    await close.click();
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

for (const width of [320, 768, 1440]) {
  test(`pages fit ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const url of ["/", "/dileme/", "/dileme/apropii-sau-apropi/", "/teorie/LES-S1-01/",
      "/dileme/categorie/morfologie/", "/grile/node/LES-S18-CI-02/",
      "/grile/GRI-001/", "/conjugare/avea/", "/dictionar/", "/dictionar/pleonasm/", "/404.html"]) {
      await page.goto(url);
      await expect(page.locator("h1")).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), url).toBe(true);
    }
  });
}

test("learning pages start with a skip link", async ({ page }) => {
  await page.goto("/dileme/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Saltă la conținut" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#continut")).toBeFocused();
});

test("content does not depend on JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    await page.goto("/");
    await expect(page.locator(".hero__title-line").first()).toHaveCSS("opacity", "1");
    const headings = page.locator(".section-heading");
    expect(await headings.count()).toBeGreaterThan(3);
    for (const heading of await headings.all()) {
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toHaveCSS("opacity", "1");
      await expect(heading).toHaveCSS("filter", "none");
    }
    await page.goto("/dictionar/pleonasm/");
    await expect(page.locator("noscript p")).toBeVisible();
    await expect(page.locator(".dictionary-note")).toContainText("A coborî jos");
  } finally {
    await page.close();
  }
});

test("the not-found page leads to the main sections", async ({ page }) => {
  await page.goto("/404.html");
  await expect(page).toHaveTitle("Pagină negăsită | Gramapedia");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Pagina nu a fost găsită");
  await expect(page.getByRole("navigation", { name: "Secțiunile site-ului" }).getByRole("link")).toHaveCount(4);
});

const accessiblePages = ["/", "/dileme/", "/dileme/apropii-sau-apropi/", "/teorie/MOR-006/", "/grile/", "/grile/GRI-001/",
  "/conjugare/avea/", "/dictionar/", "/404.html"];

for (const width of [320, 1280]) {
  test(`text is at least 12px and focus is easy to see at ${width}px`, async ({ page }) => {
    await page.route("https://dexonline.ro/**", (route) => route.abort());
    await page.setViewportSize({ width, height: 900 });
    for (const url of accessiblePages) {
      await page.goto(url);
      await page.addStyleTag({ content: "* { transition: none !important; }" });
      await page.keyboard.press("Tab");
      const problems = await page.evaluate(() => {
        const rgb = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
        const luminance = (color: string) => rgb(color).slice(0, 3)
          .map((value) => value / 255)
          .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4))
          .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
        const surface = (element: Element | null): string => {
          if (!element) return "rgb(255, 255, 255)";
          const color = getComputedStyle(element).backgroundColor;
          return (rgb(color)[3] ?? 1) > 0.9 ? color : surface(element.parentElement);
        };
        const found = new Set<string>();

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const parent = walker.currentNode.parentElement!;
          if (!walker.currentNode.textContent?.trim() || !parent.checkVisibility()) continue;
          const size = parseFloat(getComputedStyle(parent).fontSize);
          if (size < 12) found.add(`text ${size}px: ${parent.className || parent.tagName}`);
        }

        for (const element of document.querySelectorAll<HTMLElement>("a[href], button, input, summary, [tabindex='0']")) {
          if (!element.checkVisibility() || element.matches(":disabled, [tabindex='-1']")) continue;
          element.focus({ preventScroll: true });
          const name = `${element.tagName}.${element.className}`;
          // A visually hidden radio shows its focus on the label around it.
          let ring: Element | null = element.closest("label:has(.sr-only)") ?? element;
          for (let level = 0; ring && level < 3 && getComputedStyle(ring).outlineStyle === "none"; level++) ring = ring.parentElement;
          const style = ring && getComputedStyle(ring);
          if (!style || style.outlineStyle === "none" || parseFloat(style.outlineWidth) < 2) {
            found.add(`no focus ring: ${name}`);
            continue;
          }
          const [light, dark] = [luminance(style.outlineColor), luminance(surface(ring!.parentElement))].sort((a, b) => b - a);
          if ((light + 0.05) / (dark + 0.05) < 3) found.add(`weak focus ring: ${name}`);
        }
        return [...found];
      });
      expect(problems, url).toEqual([]);
    }
  });
}
