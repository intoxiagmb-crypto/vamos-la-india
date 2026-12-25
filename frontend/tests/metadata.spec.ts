import { test, expect } from "@playwright/test";

const origin = process.env.SEO_EXPECTED_ORIGIN || "https://www.vamosalaindia.com";
const googlebot = "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";

test("Googlebot receives and renders canonical metadata on dynamic detail pages", async ({ browser }) => {
  const context = await browser.newContext({ userAgent: googlebot });
  try {
    const page = await context.newPage();
    const base = process.env.SEO_TEST_BASE_URL || "http://127.0.0.1:3100";
    for (const path of ["/es/circuitos/chandigarh-shimla-manali", "/en/tours/triangulo-de-oro", "/hi/destinations/varanasi"]) {
      const response = await page.goto(`${base}${path}`, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      // Next.js can append streamed metadata to body. Googlebot reads the full DOM:
      // https://nextjs.org/docs/15/app/api-reference/functions/generate-metadata#streaming-metadata
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}${path}`);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", `${origin}${path}`);
      await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute("content", "LrhnBBKLSE2BjBWbdEibF_ZK-ylYePlxYx-1WFmED1Y");
      await expect(page.locator('meta[name="robots"]')).toHaveCount(1);
    }
  } finally {
    await context.close();
  }
});
