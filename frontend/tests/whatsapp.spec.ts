import { test, expect } from "@playwright/test";

const recipient = "https://wa.me/917579921702";

test.beforeEach(async ({ context }) => {
  // Exercise the actual click handoff without contacting WhatsApp or sending a message.
  await context.route("https://wa.me/**", route => route.fulfill({
    contentType: "text/html", body: "WhatsApp handoff captured for verification.",
  }));
});

test("all enquiry links use the verified recipient and Spanish greeting", async ({ page }) => {
  test.setTimeout(120000);
  for (const path of ["/es", "/en", "/hi", "/es/circuitos", "/es/circuitos/triangulo-de-oro-varanasi",
    "/es/contacto", "/es/destinos/varanasi", "/es/experiencias", "/es/nosotros"]) {
    await page.goto(path);
    const links = await page.locator('a[href^="https://wa.me/"]').evaluateAll(
      elements => elements.map(element => (element as HTMLAnchorElement).href)
    );
    expect(links.length, path).toBeGreaterThan(0);
    for (const href of links) {
      const url = new URL(href);
      expect(url.origin + url.pathname, path).toBe(recipient);
      expect(url.searchParams.get("text"), path).toContain("¡Felicidades");
    }
  }
});

test("mobile WhatsApp button opens the prepared chat", async ({ page }) => {
  await page.goto("/es");
  const popupPromise = page.waitForEvent("popup");
  await page.locator(".mobile-whatsapp").tap();
  const popup = await popupPromise;
  await popup.waitForLoadState();
  const url = new URL(popup.url());
  expect(url.origin + url.pathname).toBe(recipient);
  expect(url.searchParams.get("text")).toContain("Me gustaría recibir información");
});

test("contact form prepares the Spanish enquiry with visitor details", async ({ page }) => {
  await page.goto("/en/contact");
  const form = page.locator(".inquiry-form");
  const button = form.getByRole("button", { name: /WhatsApp/i });
  await expect(button).toBeEnabled();
  await form.locator('[name="name"]').fill("Ana Test");
  await form.locator('[name="country"]').fill("España");
  await form.locator('[name="email"]').fill("ana@example.test");
  await form.locator('[name="message"]').fill("Quisiera visitar Varanasi & Agra.");
  const popupPromise = page.waitForEvent("popup");
  await button.click();
  const popup = await popupPromise;
  await popup.waitForLoadState();
  const url = new URL(popup.url());
  expect(url.origin + url.pathname).toBe(recipient);
  const text = url.searchParams.get("text");
  expect(text).toContain("¡Felicidades");
  expect(text).toContain("Nombre: Ana Test");
  expect(text).toContain("País: España");
  expect(text).toContain("Quisiera visitar Varanasi & Agra.");
});

test("tour builder includes selected travel details in the outgoing message", async ({ page }) => {
  await page.goto("/es/circuitos/triangulo-de-oro-varanasi");
  await page.locator("#inquiry-yourName").fill("Ana Test");
  await page.locator("#inquiry-travelDate").fill("2027-02-20");
  await page.locator("#inquiry-travelers").fill("4");
  await page.locator("#inquiry-extraMessage").fill("Habitación familiar, por favor.");
  const popupPromise = page.waitForEvent("popup");
  await page.locator('[data-inquiry-source="tour-detail-builder"]').click();
  const popup = await popupPromise;
  await popup.waitForLoadState();
  const url = new URL(popup.url());
  expect(url.origin + url.pathname).toBe(recipient);
  const text = url.searchParams.get("text");
  for (const value of ["¡Felicidades", "Varanasi", "2027-02-20", "Número de viajeros: 4", "Ana Test", "Habitación familiar"])
    expect(text).toContain(value);
});
