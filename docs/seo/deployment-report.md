# Deployment and measurement handoff

Prepared 14 December 2026. Feature branch: `feat/global-seo-aeo-geo`, based on `627aee2`. Review before deployment. No production deployment, DNS change, Search Console submission or customer message was performed.

## Production blocker and configuration

The pre-change public crawl found localhost canonicals, noindex on every HTML page, disallow-all robots and an empty sitemap. Correct these in the **frontend production environment**, not a repository-root `.env`. The code defaults to the requested public domain. Following the build failure on commit `8159db5`, missing SEO variables no longer abort a Vercel production build: indexing defaults to enabled only for Vercel production. Explicit `SEO_INDEXABLE=false` still disables it; preview/development/custom staging remain blocked even with `true`. Non-Vercel hosts require explicit `SEO_INDEXABLE=true`. Invalid supplied origins and nonboolean indexing values are still rejected. Environment changes require a rebuild.

```dotenv
NEXT_PUBLIC_SITE_URL=https://www.vamosalaindia.com
NEXT_PUBLIC_API_URL=https://YOUR-REAL-BACKEND/api
SEO_INDEXABLE=true
NEXT_PUBLIC_GA_ID=G-YOUR-REAL-ID
GOOGLE_SITE_VERIFICATION=YOUR-VERIFICATION-VALUE
BING_SITE_VERIFICATION=YOUR-VERIFICATION-VALUE
```

Do not copy the loopback API or `G-TEST123` used in tests to production. GA4 measurement IDs and verification values are public identifiers, not credentials. Keep server credentials out of public variables, markup and Git. Use `SEO_INDEXABLE=false` on staging. Configure HTTPS/noncanonical-host redirects at the hosting layer after checking current host routing.

## Release order

1. Review the audit, code diff, region guides and translation inventory. Confirm tour services, dates/transfer inconsistencies recorded in the original content audit, licensed images, company identity and actual contact fields. No invented Person, address, ratings, reviews or prices were added.
2. Deploy the backend serializer changes first. They expose `available_locales` based on actual content; no migration is needed. Do not rerun the old seed command over reviewed production translations. Back up CMS content before normal release operations.
3. Populate real WhatsApp number/country code, email and official social URLs in WebsiteSettings. A missing/invalid recipient now routes to the localized contact page; the contact form explains when the channel is unavailable. This is a launch blocker for qualified enquiry generation until configured.
4. Deploy the frontend with the environment above, after the PR review. New Rajasthan/Nepal region guides share existing destination templates; all previous slugs remain unchanged. Existing translated aliases continue using permanent **308**, which preserves HTTP methods. There is no justified blanket 301 migration. `live-crawl.json` is the pre-release URL inventory.
5. Run the production check command below. Expect a production sitemap containing **126 URLs with the current fallback catalogue**, not the earlier report's 162. All 168 content URLs still resolve; 42 incomplete English details are excluded until complete. CMS updates can change those counts. Incomplete pages display a language notice; all retain canonical URLs.
6. Verify ownership in Search Console and Bing; submit `/sitemap.xml`; inspect ES/EN/HI home, guide, translated tour and destination samples. Verify actual selected canonicals and crawl access at CDN/WAF level. Index membership is not proven by HTTP 200 or a sitemap.
7. Use Schema.org Validator and Google's Rich Results Test on deployed samples. Local checks parse every JSON-LD block, verify entity uniqueness, ordered itineraries and rendered content. They are not certification of Google rich-result eligibility. No FAQ rich-result promise is made.

```bash
cd frontend
npm ci
npm run typecheck
npm run lint
npm run build
SEO_TEST_BASE_URL=https://www.vamosalaindia.com \
SEO_EXPECTED_ORIGIN=https://www.vamosalaindia.com \
SEO_EXPECT_INDEXABLE=true npm run check:seo
```

The smoke test is intentionally strict against the bundled catalogue. If CMS adds/removes routes, regenerate the expected inventory after reviewing the change rather than restoring obsolete content to satisfy a test. A real API 404/410 now remains missing instead of resurrecting a bundled page; connectivity/server failures still use the bundled catalogue. Five-minute fetch caching can delay CMS updates; verify after cache expiry/redeployment. CMS and fallback must stay synchronized.

## GA4 event contract and account setup

The Google tag loads only after analytics consent. Preference controls remain accessible in all three languages and allow withdrawal. Outbound link text, WhatsApp message/number, customer name, email, phone, country field, dates, traveller counts and comments are never sent as custom analytics fields. Page URLs exclude queries/fragments; the initial external referrer is reduced to its origin. Advertising storage/signals are disabled. The business still needs complete privacy/cookie wording; existing brief legal pages remain noindex.

| Event | Exact trigger | Meaning |
| --- | --- | --- |
| `page_view` | Initial consented page and each pathname change | Consented visit; page path + language, clean location/referrer |
| `whatsapp_click` | Click on an actual recipient link, or a valid contact-form WhatsApp handoff | Attempt to open a conversation; not proof a message was sent |
| `contact_form_submit` | Validated form with an available recipient, before the handoff | Valid enquiry handoff attempt; not server-persisted delivery |
| `tour_enquiry` | Recipient link on a tour detail or tour-card/builder with known slug | Tour-specific enquiry attempt |

In the GA4 web stream, **disable automatic Enhanced Measurement page history, outbound-click and form interactions**. This implementation owns these events; automatic outbound tracking could collect the complete WhatsApp URL and its message, while history tracking could double-count page views. Disable other automatic URL-bearing measurements unless separately reviewed. Do not attach an additional tag manager with duplicate events. Register event-scoped `language`, `source` and `tour_slug` custom dimensions. Use GA4's country/device and session source/medium dimensions, not customer-entered fields, for reporting.

Verify DebugView with the real test property: accept → one page_view; navigate → one more; reject → no subsequent app events; invalid form → no submission; valid form → one submission/WhatsApp event; tour link → one WhatsApp + one tour_enquiry. Local tests use a synthetic recipient, stub the tag and prevent external handoffs. They verify emitted events and privacy, **not delivery to a real GA4 account**.

Do not mark these handoffs as purchase or begin_checkout. No checkout, payment or lead-persistence service exists here. Integrate `generate_lead` only after backend/CRM acceptance; `begin_checkout` only when a real booking flow starts; `purchase` only after a trusted payment/booking confirmation with deduplicated transaction ID, actual value and currency. Keep Measurement Protocol secrets server-side and implement these integrations only against verified systems. Human confirmation of a received enquiry remains an operations metric until that integration exists.

## Local browser and CI reproduction

Use a production build with `NEXT_PUBLIC_API_URL=http://127.0.0.1:9100/api`, public origin, `SEO_INDEXABLE=true` and test-only `NEXT_PUBLIC_GA_ID=G-TEST123`. Start `node tests/api-fixture.mjs`, then `npm run start -- -H 127.0.0.1 -p 3100`. Run `npm test` and `SEO_EXPECT_INDEXABLE=true npm run check:seo`. The fixture binds only to loopback and must never be deployed. On macOS tests use installed Chrome; elsewhere `npx playwright install chromium`, or supply `CHROME_PATH`. CI installs Chromium and runs the same checks plus Django tests.

Optional lab audit: run Lighthouse in a separate temporary tooling directory, not production dependencies, using the recorded version in the lab JSON. Use mobile defaults, cold navigation and the same Chrome/network profile when comparing releases. A localhost result cannot establish production field performance. Measure the deployed release again and review Search Console/CrUX when enough real-user samples exist.

## Rollback

Retain the last deployment and database backup. This change needs no schema migration. Roll back frontend/backend artifacts together if metadata or enquiry regressions occur; retain correct public origin and intentional indexing flags. Do not revert to localhost canonicals. Keep a reviewed translation only when both CMS and fallback contain it. Inspect key URLs and enquiry handoffs after rollback.

## Remaining external work

- Finish and review 140 copied English itinerary descriptions plus associated fields, and 29 destination histories/attractions; publish matching CMS/fallback updates.
- Provide real contacts, actual GA4/Search Console/Bing access, target countries and measured keyword exports.
- Supply authentic author/team information, original licensed imagery and verifiable third-party reviews; no such claims were invented.
- Validate booking/payment/policies and implement confirmed conversions only when real backend events exist.
- Approve/release the reviewed branch, then remeasure public accessibility, indexability and mobile field performance.
