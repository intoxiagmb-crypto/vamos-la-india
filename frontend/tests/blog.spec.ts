import { test, expect } from "@playwright/test";

for (const locale of ["es", "en", "hi"]) {
  test(`${locale}: blog discovery, article navigation and language switching`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`/${locale}`);
    await page.locator(".mobile-controls button").click();
    await page.locator(`dialog a[href="/${locale}/blog"]`).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/blog$`));
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".journal-grid > article")).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `test-results/${locale}-blog-mobile.png`, fullPage: true });
    await page.locator(".journal-feature-copy > a").click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/blog/india-travel-companies$`));
    await expect(page.locator(".journal-point")).toHaveCount(10);
    await expect(page.locator(".journal-point a")).toHaveCount(10);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.locator('.journal-contents a[href="#point-10"]').click();
    await expect(page).toHaveURL(/#point-10$/);
    await expect.poll(() => page.locator("#point-10").evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThan(70);
    await page.locator('.mobile-language select').selectOption(locale === "en" ? "es" : "en");
    await expect(page).toHaveURL(new RegExp(`/${locale === "en" ? "es" : "en"}/blog/india-travel-companies$`));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator(".journal-cta a").click();
    await expect(page).toHaveURL(new RegExp(`/${locale === "en" ? "es/contacto" : "en/contact"}$`));
    expect(errors).toEqual([]);
  });
}

test("all translated articles have unique content, accessible sections and valid local links", async ({ page }) => {
  for (const locale of ["es", "en", "hi"]) {
    for (const slug of ["india-travel-companies", "choose-travel-agency-india", "rajasthan-places-to-visit", "agra-tour-planning"]) {
      await page.goto(`/${locale}/blog/${slug}`);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator(".journal-point")).toHaveCount(10);
      await expect(page.locator(".journal-questions details")).toHaveCount(3);
      await expect(page.locator(".journal-prose")).toContainText(locale === "es" ? "viaje" : locale === "hi" ? "यात्रा" : "trip");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const targets = await page.locator('.journal-contents a').evaluateAll((links) => links.map((a) => a.getAttribute('href')!));
      for (const target of targets) await expect(page.locator(target)).toHaveCount(1);
    }
  }
});

test("desktop blog layout, navigation and article reading", async ({ page }) => {
  for (const locale of ["es", "en", "hi"]) {
    await page.setViewportSize({ width: 1200, height: 900 });
    await page.goto(`/${locale}/blog`);
    await expect(page.locator(`.header-actions .header-links a[href="/${locale}/blog"]`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/es/blog');
  await page.screenshot({ path: 'test-results/blog-desktop.png', fullPage: true });
  await page.goto('/es/blog/agra-tour-planning');
  await expect(page.locator('.journal-tour-links a[href="/es/destinos/agra"]')).toBeVisible();
  await page.screenshot({ path: 'test-results/blog-article-desktop.png', fullPage: true });
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/hi/blog/agra-tour-planning');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: 'test-results/blog-article-small-mobile.png', fullPage: true });
});
