import { test, expect } from "@playwright/test";

for (const locale of ["es", "en", "hi"]) {
  test(`${locale}: mobile layout, menu and rendered guide`, async ({ page }) => {
    await page.goto(`/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.locator('.mobile-controls button').click();
    await expect(page.locator("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog")).not.toBeVisible();
    await page.goto(`/${locale}/${locale === "es" ? "guia-de-viaje" : "travel-guide"}`);
    await expect(page.locator('a[href="https://indianvisaonline.gov.in/"]')).toBeVisible();
    await expect(page.locator('time[datetime="2026-12-14"]')).toBeVisible();
    await page.screenshot({ path: `test-results/${locale}-mobile-guide.png`, fullPage: true, scale: "css" });
  });
}

test("consent, sanitized SPA page views and enquiry handoffs", async ({ page }) => {
  let tagRequests = 0;
  await page.route('https://www.googletagmanager.com/**', route => { tagRequests++; return route.fulfill({ contentType: 'application/javascript', body: '' }); });
  await page.goto('/en/contact?email=private@example.test#sensitive');
  expect(tagRequests).toBe(0);
  await page.getByRole('button', { name: 'Allow', exact: true }).click();
  await expect.poll(() => tagRequests).toBe(1);
  await expect.poll(() => page.evaluate(() => (window.dataLayer || []).map(x => Array.from(x as ArrayLike<unknown>)).filter(x => x[0] === 'event' && x[1] === 'page_view').length)).toBe(1);
  const form = page.locator('.inquiry-form');
  // No valid recipient in fallback mode: the UI must not pretend that a lead can be sent.
  if (await form.getByRole('button', { name: /WhatsApp/i }).isDisabled()) {
    await expect(form.getByRole('status')).toBeVisible();
  } else {
    await form.getByRole('button', { name: /WhatsApp/i }).click();
    await expect(form.locator('[role="alert"]').first()).toBeVisible();
    await form.locator('[name="name"]').fill('Private Test Name');
    await form.locator('[name="country"]').fill('Test Country');
    await form.locator('[name="email"]').fill('private@example.test');
    await form.locator('[name="message"]').fill('Private test message');
    await page.evaluate(() => { window.open = () => null; });
    await form.getByRole('button', { name: /WhatsApp/i }).click();
    const events = await page.evaluate(() => (window.dataLayer || []).map(x => Array.from(x as ArrayLike<unknown>)).filter(x => x[0] === 'event'));
    expect(events.filter(x => x[1] === 'contact_form_submit')).toHaveLength(1);
    expect(events.filter(x => x[1] === 'whatsapp_click')).toHaveLength(1);
    expect(events.some(x => ['generate_lead', 'purchase', 'begin_checkout'].includes(String(x[1])))).toBe(false);
  }
  const data = await page.evaluate(() => JSON.stringify(window.dataLayer));
  expect(data).not.toContain('private@example');
  expect(data).not.toContain('Private Test');
  expect(data).not.toContain('Private test message');
  await page.locator('.brand-wordmark').click();
  await expect.poll(() => page.evaluate(() => (window.dataLayer || []).map(x => Array.from(x as ArrayLike<unknown>)).filter(x => x[0] === 'event' && x[1] === 'page_view').length)).toBe(2);
  await page.getByRole('button', { name: 'Analytics preferences' }).click();
  await page.getByRole('button', { name: 'Decline', exact: true }).click();
  expect(await page.evaluate(() => window.vamosAnalyticsAllowed)).toBe(false);
});

test('tour enquiry is an attempt, with no customer values in analytics', async ({ page, context }) => {
  await page.route('https://www.googletagmanager.com/**', route => route.fulfill({ contentType: 'application/javascript', body: '' }));
  await context.route('https://wa.me/**', route => route.fulfill({ contentType: 'text/html', body: 'Local test: no message sent.' }));
  await page.addInitScript(() => localStorage.setItem('vamos-analytics-consent', 'granted'));
  await page.goto('/en/tours/chandigarh-shimla-manali');
  await expect.poll(() => page.evaluate(() => Boolean(window.gtag && window.vamosAnalyticsAllowed))).toBe(true);
  await page.locator('#inquiry-yourName').fill('Private Traveller');
  await page.locator('#inquiry-extraMessage').fill('Do not send this to analytics');
  const link = page.locator('[data-inquiry-source="tour-detail-builder"]');
  await expect(link).toHaveAttribute('href', /^https:\/\/wa.me\/15555550100\?text=/);
  await link.tap();
  await expect.poll(() => page.evaluate(() => (window.dataLayer || []).map(x => Array.from(x as ArrayLike<unknown>)).filter(x => x[0] === "event" && x[1] === "whatsapp_click").length)).toBe(1);
  const events = await page.evaluate(() => (window.dataLayer || []).map(x => Array.from(x as ArrayLike<unknown>)).filter(x => x[0] === 'event'));
  expect(events.filter(x => x[1] === 'whatsapp_click')).toHaveLength(1);
  expect(events.filter(x => x[1] === 'tour_enquiry')).toHaveLength(1);
  expect(JSON.stringify(events)).toContain('chandigarh-shimla-manali');
  expect(JSON.stringify(events)).not.toContain('Private Traveller');
  expect(JSON.stringify(events)).not.toContain('Do not send');
  expect(events.some(x => x[1] === 'purchase')).toBe(false);
});

test('desktop region page preserves layout and related routes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/es/destinos/rajasthan');
  await expect(page.locator('h1')).toHaveText('Rajasthan');
  await expect(page.locator('main a[href="/es/destinos/jaisalmer"]').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: 'test-results/desktop-rajasthan.png', scale: 'css' });
});

test('CMS removal does not resurrect a bundled tour', async ({ request }) => {
  await request.get('http://127.0.0.1:9100/__test/unpublish?enabled=true');
  try {
    const response = await request.get('/en/tours/chandigarh-shimla-manali', { headers: { 'user-agent': 'Googlebot' } });
    expect(response.status()).toBe(404);
  } finally {
    await request.get('http://127.0.0.1:9100/__test/unpublish?enabled=false');
  }
});
