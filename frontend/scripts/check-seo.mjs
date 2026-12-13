import assert from "node:assert/strict";

const base = (process.env.SEO_TEST_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const origin = (process.env.SEO_EXPECTED_ORIGIN || "http://localhost:3000").replace(/\/$/, "");
const indexable = process.env.SEO_EXPECT_INDEXABLE === "true";
const locales = ["es", "en", "hi"];
const paths = {
  es: ["", "/circuitos", "/destinos", "/nosotros", "/contacto", "/guia-de-viaje", "/circuitos/chandigarh-shimla-manali", "/destinos/agra"],
  en: ["", "/tours", "/destinations", "/about", "/contact", "/travel-guide", "/tours/chandigarh-shimla-manali", "/destinations/agra"],
  hi: ["", "/tours", "/destinations", "/about", "/contact", "/travel-guide", "/tours/chandigarh-shimla-manali", "/destinations/agra"],
};
function attrs(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1].toLowerCase(), m[2].replace(/&amp;/g, "&")]));
}
async function request(path, options = {}) {
  return fetch(`${base}${path}`, { signal: AbortSignal.timeout(60000), headers: { "user-agent": "Googlebot" }, ...options });
}
let checked = 0;
const titles = new Set();
for (const locale of locales) {
  for (let i = 0; i < paths[locale].length; i++) {
    const path = `/${locale}${paths[locale][i]}`;
    const res = await request(path);
    assert.equal(res.status, 200, path);
    const html = await res.text();
    assert.equal(attrs(html.match(/<html\b[^>]*>/)?.[0] || "").lang, locale, `${path}: HTML language`);
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    assert.ok(title && !titles.has(title), `${path}: missing or duplicated title`); titles.add(title);
    const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map((m) => attrs(m[0]));
    assert.ok(meta.find((m) => m.name === "description")?.content, `${path}: description`);
    assert.equal(meta.find((m) => m.property === "og:url")?.content, `${origin}${path}`, `${path}: Open Graph URL`);
    assert.ok(meta.some((m) => m.name === "twitter:card" && m.content === "summary_large_image"));
    const robots = meta.find((m) => m.name === "robots")?.content || "";
    assert.equal(robots.includes("noindex"), !indexable, `${path}: robots=${robots}`);
    const links = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => attrs(m[0]));
    assert.equal(links.find((l) => l.rel === "canonical")?.href, `${origin}${path}`, `${path}: canonical`);
    for (const alternate of locales) {
      assert.equal(links.find((l) => l.hreflang === alternate)?.href, `${origin}/${alternate}${paths[alternate][i]}`, `${path}: ${alternate} alternate`);
    }
    assert.equal(links.find((l) => l.hreflang === "x-default")?.href, `${origin}/es${paths.es[i]}`);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
    assert.ok(schemas.some((s) => s["@type"] === "TravelAgency"), `${path}: organization`);
    if (path.includes("chandigarh-shimla-manali")) {
      const trip = schemas.find((s) => s["@type"] === "TouristTrip");
      assert.equal(trip?.itinerary?.["@type"], "ItemList");
      assert.equal(trip.itinerary.itemListElement.length, 8);
      // Check actual rendered page content, excluding scripts/JSON data.
      const content = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
      assert.ok(content.includes(trip.itinerary.itemListElement[7].description), `${path}: collapsed day 8 is missing from HTML`);
      assert.ok(schemas.some((s) => s["@type"] === "BreadcrumbList"));
    }
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: exactly one h1`);
    checked++;
  }
  console.log(`Checked ${locale}: ${paths[locale].length} pages`);
}
for (const [alias, target] of [["/es/tours", "/es/circuitos"], ["/en/circuitos/chandigarh-shimla-manali", "/en/tours/chandigarh-shimla-manali"], ["/hi/destinos/agra", "/hi/destinations/agra"], ["/en/guia-de-viaje", "/en/travel-guide"], ["/", "/es"]]) {
  const res = await request(alias, { redirect: "manual" });
  assert.equal(res.status, 308, `${alias}: permanent redirect`);
  assert.equal(new URL(res.headers.get("location"), base).pathname, target);
}
const robots = await (await request("/robots.txt")).text();
const sitemap = await (await request("/sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (indexable) {
  assert.ok(robots.includes("OAI-SearchBot"));
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  assert.ok(urls.length >= 162, `Incomplete sitemap: ${urls.length}`);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.includes(`${origin}/en/destinations/agra`));
  assert.ok(urls.every((url) => url.startsWith(`${origin}/`)));
  assert.ok(!sitemap.includes("<lastmod>"), "Do not fabricate modification dates");
  assert.ok(sitemap.includes('hreflang="x-default"'));
} else {
  assert.ok(robots.includes("Disallow: /"));
  assert.equal(urls.length, 0);
}
const missing = await request("/en/tours/not-a-real-tour");
assert.equal(missing.status, 404, "Unknown tour should return 404");
const legal = await (await request("/en/legal/privacidad")).text();
assert.ok(/name="robots" content="noindex/.test(legal), "Legal stub must not be indexed");
console.log(`SEO checks passed: ${checked} pages, five redirects, schemas, crawler rules, sitemap and missing tour.`);
