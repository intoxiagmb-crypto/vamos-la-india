import assert from 'node:assert/strict';
import fs from 'node:fs';
import { canCrawl, parseRobots } from './robots-policy.mjs';
const base = process.env.SEO_TEST_BASE_URL || 'http://127.0.0.1:3100';
const origin = process.env.SEO_EXPECTED_ORIGIN || 'https://www.vamosalaindia.com';
const indexable = process.env.SEO_EXPECT_INDEXABLE === 'true';
const data = JSON.parse(fs.readFileSync(new URL('../lib/fallback-data.json', import.meta.url)));
const locales = ['es','en','hi'];
const blogPosts = JSON.parse(fs.readFileSync(new URL('../lib/blog/en.json', import.meta.url)));
const segments = { es: ['', 'circuitos','destinos','experiencias','nosotros','galeria','contacto','guia-de-viaje'], en: ['', 'tours','destinations','experiences','about','gallery','contact','travel-guide'], hi: ['', 'tours','destinations','experiences','about','gallery','contact','travel-guide'] };
const decode = s => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>');
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m => [m[1].toLowerCase(), decode(m[2])]));
// This audit parses raw HTML without running JavaScript. Request the blocking
// metadata response used for HTML-only crawlers; Googlebot supports Next.js
// streamed metadata and is checked in tests/metadata.spec.ts after rendering.
const userAgent = process.env.SEO_TEST_USER_AGENT || 'Twitterbot/1.0';
const request = (path, options = {}) => fetch(`${base}${path}`, { signal: AbortSignal.timeout(60000), headers: {'user-agent':userAgent}, ...options });
const robotsResponse = await request('/robots.txt', { redirect: 'manual' });
assert.equal(robotsResponse.status, 200, 'robots.txt status');
assert.match(robotsResponse.headers.get('content-type') || '', /^text\/plain\b/i);
const policy = parseRobots(await robotsResponse.text());
// Both Googlebot variants use the Googlebot product token for robots rules.
for (const crawler of ['Googlebot', 'OAI-SearchBot', 'UnspecifiedCrawler']) {
  for (const path of ['/', '/es', '/en', '/hi', '/sitemap.xml', '/_next/static/test.js']) {
    assert.equal(canCrawl(policy, crawler, path), indexable, `${crawler}: crawl access for ${path}`);
  }
  for (const path of ['/api/settings/', '/admin/login/']) {
    assert.equal(canCrawl(policy, crawler, path), false, `${crawler}: private path ${path}`);
  }
}
if (indexable) assert.ok(policy.sitemaps.includes(`${origin}/sitemap.xml`), 'robots sitemap discovery');
const paths = locales.flatMap(l => [
  `/${l}/blog`, ...blogPosts.map(post => `/${l}/blog/${post.slug}`),
  ...segments[l].map(s => `/${l}${s ? `/${s}` : ''}`),
  ...data[l].tours.map(t => `/${l}/${segments[l][1]}/${t.slug}`),
  ...[...data[l].destinations.map(d => d.slug),'rajasthan','nepal'].map(s => `/${l}/${segments[l][2]}/${s}`),
]);
const records = new Map(), titles = new Set(), descriptions = new Set(), internalLinks = new Set();
for (const path of paths) {
  const res = await request(path); assert.equal(res.status, 200, path);
  assert.equal(res.redirected, false, `${path}: canonical page must not redirect`);
  const html = await res.text();
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '';
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map(m => attrs(m[0]));
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(m => attrs(m[0]));
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = meta.find(m => m.name === 'description')?.content;
  assert.ok(title && !titles.has(title), `${path}: duplicate/missing title`); titles.add(title);
  assert.ok(description && !descriptions.has(description), `${path}: duplicate/missing description`); descriptions.add(description);
  assert.equal(attrs(html.match(/<html\b[^>]*>/)?.[0] || '').lang, path.split('/')[1]);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: H1`);
  assert.equal(links.filter(l => l.rel === 'canonical').length, 1);
  assert.equal(links.find(l => l.rel === 'canonical')?.href, `${origin}${path}`, `${path}: canonical`);
  assert.ok([...head.matchAll(/<link\b[^>]*>/g)].some(m => attrs(m[0]).rel === 'canonical'), `${path}: canonical in head`);
  const verification = meta.filter(m => m.name === 'google-site-verification');
  assert.equal(verification.length, 1, `${path}: duplicate/missing verification`);
  assert.equal(verification[0].content, 'LrhnBBKLSE2BjBWbdEibF_ZK-ylYePlxYx-1WFmED1Y');
  assert.ok(head.includes('name="google-site-verification"'), `${path}: verification in head`);
  assert.equal(meta.find(m => m.property === 'og:url')?.content, `${origin}${path}`);
  assert.ok(meta.some(m => m.name === 'twitter:card' && m.content === 'summary_large_image'));
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
  assert.equal(schemas.filter(s => s['@type'] === 'TravelAgency').length, 1);
  const ids = schemas.map(s => s['@id']).filter(Boolean); assert.equal(ids.length, new Set(ids).size);
  for (const schema of schemas) {
    assert.equal(schema['@context'], 'https://schema.org');
    assert.ok(!schema.aggregateRating && !schema.review);
    if (schema['@type'] === 'BlogPosting') {
      assert.equal(schema.url, `${origin}${path}`);
      assert.equal(schema.inLanguage, path.split('/')[1]);
      assert.equal(schema.mainEntityOfPage['@id'], `${origin}${path}`);
      assert.ok(html.includes(`<time dateTime="${schema.datePublished}"`) || html.includes(`<time datetime="${schema.datePublished}"`));
      const visible = decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, ''));
      assert.ok(visible.includes(schema.headline));
      assert.equal((html.match(/class="journal-point"/g) || []).length, 10);
    }
    if (schema['@type'] === 'TouristTrip') {
      const days = schema.itinerary.itemListElement;
      assert.equal(schema.itinerary['@type'], 'ItemList');
      assert.equal(new Set(days.map(d => d.position)).size, days.length);
      const visible = decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, ''));
      for (const day of days) assert.ok(visible.includes(day.description), `${path}: day ${day.position} absent from HTML`);
    }
  }
  const noindex = meta.find(m => m.name === 'robots')?.content.includes('noindex');
  assert.equal(meta.filter(m => m.name === 'robots').length, 1, `${path}: robots metadata`);
  assert.equal(meta.filter(m => m.name === 'googlebot').length, 1, `${path}: Googlebot metadata`);
  assert.equal(meta.find(m => m.name === 'googlebot').content.includes('noindex'), noindex, `${path}: conflicting Googlebot indexing`);
  if (indexable && !noindex) {
    assert.ok(!/\b(noindex|none)\b/i.test(res.headers.get('x-robots-tag') || ''), `${path}: HTTP indexing restriction`);
    assert.ok(canCrawl(policy, 'Googlebot', path), `${path}: blocked by robots.txt`);
  }
  if (!indexable) assert.ok(noindex, `${path}: preview indexing`);
  records.set(path, {noindex, alternates: links.filter(l => l.hreflang)});
  for (const match of html.matchAll(/<a\b[^>]*>/g)) {
    const href = attrs(match[0]).href;
    if (href?.startsWith('/') && !href.startsWith('//')) internalLinks.add(new URL(href, base).pathname);
    assert.ok(!href?.startsWith('https://wa.me/?'), `${path}: no WhatsApp recipient`);
  }
}
for (const [path, record] of records) {
  if (!record.alternates.length) { if (indexable) assert.ok(record.noindex, `${path}: missing alternates`); continue; }
  assert.ok(record.alternates.some(a => a.href === `${origin}${path}`));
  assert.equal(new Set(record.alternates.map(a => a.hreflang)).size, record.alternates.length, `${path}: duplicate hreflang`);
  for (const alternate of record.alternates) {
    const locale = alternate.hreflang === 'x-default' ? 'es' : alternate.hreflang;
    assert.ok(locales.includes(locale), `${path}: unsupported hreflang`);
    assert.equal(new URL(alternate.href).origin, origin, `${path}: alternate origin`);
    assert.equal(new URL(alternate.href).pathname.split('/')[1], locale, `${path}: alternate language`);
    const target = records.get(new URL(alternate.href).pathname);
    assert.ok(target, `${path}: nonexistent alternate`);
    assert.ok(target.alternates.some(a => a.href === `${origin}${path}`), `${path}: nonreciprocal alternate`);
    if (indexable) assert.ok(!target.noindex, `${path}: unindexable alternate`);
  }
}
for (const path of internalLinks) if (!records.has(path)) assert.equal((await request(path)).status, 200, `Broken link ${path}`);
for (const [alias,target] of [['/es/tours','/es/circuitos'],['/en/circuitos/chandigarh-shimla-manali','/en/tours/chandigarh-shimla-manali'],['/hi/destinos/agra','/hi/destinations/agra'],['/en/guia-de-viaje','/en/travel-guide'],['/','/es']]) {
  const res = await request(`${alias}?utm_source=audit`, {redirect:'manual'}); assert.equal(res.status,308,alias);
  const location = new URL(res.headers.get('location'),base); assert.equal(location.pathname,target);
  if (alias !== '/') assert.equal(location.search,'?utm_source=audit');
}
for (const path of ['/xx','/en/blog/not-a-real-post','/en/tours/not-a-real-tour','/hi/destinations/not-a-place']) assert.equal((await request(path)).status,404,path);
const sitemapResponse = await request('/sitemap.xml', { redirect: 'manual' });
assert.equal(sitemapResponse.status, 200, 'sitemap status');
assert.match(sitemapResponse.headers.get('content-type') || '', /^(application|text)\/xml\b/i);
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
if (indexable) {
  const eligible = [...records].filter(([,r]) => !r.noindex).map(([p]) => `${origin}${p}`);
  assert.deepEqual(urls.sort(),eligible.sort(),'Sitemap must exactly match eligible pages');
  assert.ok(!sitemap.includes('<lastmod>'));
  for (const match of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = decode(match[1].match(/<loc>(.*?)<\/loc>/)[1]);
    const alternates = [...match[1].matchAll(/<xhtml:link\b[^>]*>/g)].map(m => attrs(m[0]));
    const expected = records.get(new URL(url).pathname).alternates;
    const normalize = links => links.map(({ hreflang, href }) => `${hreflang} ${href}`).sort();
    assert.ok(alternates.every(link => link.rel === 'alternate'), `${url}: sitemap alternate relation`);
    assert.deepEqual(normalize(alternates), normalize(expected), `${url}: sitemap/HTML hreflang mismatch`);
  }
} else { assert.equal(urls.length,0); }
for (const locale of locales) assert.ok(/name="robots" content="noindex/.test(await (await request(`/${locale}/legal/privacidad`)).text()));
const result = {pages:records.size,internal_links:internalLinks.size,sitemap_urls:urls.length,indexable,unavailable_translations:[...records].filter(([,r]) => !r.alternates.length).map(([p])=>p)};
console.log(JSON.stringify(result,null,2));
if (process.env.SEO_REPORT_PATH) fs.writeFileSync(process.env.SEO_REPORT_PATH,JSON.stringify(result,null,2));
