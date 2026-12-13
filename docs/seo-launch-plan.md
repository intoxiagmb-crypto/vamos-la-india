# Vamos a La India — SEO, GEO and AEO launch plan

> Historical 13 December baseline. Superseded by the [14 December audit](seo/audit.md), [deployment report](seo/deployment-report.md) and [90-day plan](seo/90-day-plan.md). In particular, the earlier 162-URL sitemap and complete-English assumptions do not apply after translation validation.

Prepared 13 December 2026. The 15-day schedule begins when the production site is live and ownership access is available. It is an execution and measurement window, not a promise of first place in Google, ChatGPT or any other search experience.

## What is implemented

- Unique titles/descriptions and social sharing metadata for home, catalogues, tours, destinations, experiences, about, gallery, contact and travel guide pages in Spanish, English and Hindi.
- One canonical route per locale. Historical translated route aliases permanently redirect (308), retaining query parameters. Existing package slugs remain intact.
- Reciprocal `es`, `en`, `hi` and `x-default` alternate URLs. Correct server-rendered document language.
- Production sitemap includes all three languages, all 14 tours, all 32 destinations and eight primary pages per language: 162 URLs with the current catalogue. It excludes aliases and short legal pages. Modification dates are omitted because reliable editorial dates are not exposed by the API.
- Local and preview environments have noindex metadata, disallow-all robots and an empty sitemap. A confirmed public origin and `SEO_INDEXABLE=true` are required to activate production indexing.
- Production robots permit normal crawlers and explicitly allow `OAI-SearchBot`. This is a crawl permission, not guaranteed discovery or citation. Hosting/CDN rules must also allow genuine crawlers.
- JSON-LD for TravelAgency, WebSite, page entities, TouristTrip with ordered itinerary, TouristDestination, ItemList and BreadcrumbList. Structured data uses existing business and package information; no invented reviews, awards, prices, coordinates or rankings.
- All FAQ and itinerary answers appear in initial HTML while retaining accessible expand/collapse controls.
- A visible, linked travel guide compares actual packages and answers questions about routes, duration, quotations and inclusions. It is available at `/es/guia-de-viaje`, `/en/travel-guide` and `/hi/travel-guide`.
- Fonts are bundled locally with their licenses. Hero text is visible in server HTML without depending on its entry animation.
- Search Console and Bing ownership meta-tag configuration is available. Existing analytics configuration is retained with validation of GA4 IDs.

## Required before public launch

1. Confirm the canonical domain and main customer markets. The original deployment documentation mentions `www.vamosalaindia.com`, but that is not proof of domain ownership or an instruction to deploy there. It was used only as an isolated build/test fixture. No production domain has been set in a committed environment file.
2. Supply real business contact data: WhatsApp number with country code, email, office address, official social accounts and Google Business Profile URL. The current local CMS contact fields are empty. Populate WebsiteSettings in the production CMS. Never substitute guessed contact details.
3. Have the owner review itinerary accuracy, included services, guide availability and English translations. Older English catalogue entries inherit some Spanish itinerary descriptions from the existing English seed routine; metadata does not fix those translations. The new Chandigarh package and travel guide have explicit translations.
4. Replace illustrative stock photographs with licensed, authentic business/trip photos where available. Supply actual team information, credentials if held and genuine customer reviews. Publish only claims the company can substantiate.
5. Confirm booking, payment, cancellation and privacy wording with the business. Existing legal pages are brief summaries and remain noindex; this work is not a legal review.
6. Verify Google Search Console and Bing Webmaster Tools ownership. Verification tags alone do not verify or submit the site. Configure a real, eligible Google Business Profile with consistent business details. These account changes and submissions have not been performed.

## Frontend deployment settings

Next.js reads environment files from `frontend`, not the repository root. Use `frontend/.env.local` locally or the hosting dashboard for production.

```dotenv
NEXT_PUBLIC_SITE_URL=https://YOUR-CONFIRMED-DOMAIN
NEXT_PUBLIC_API_URL=https://YOUR-BACKEND/api
SEO_INDEXABLE=true
GOOGLE_SITE_VERIFICATION=YOUR-GOOGLE-TOKEN
BING_SITE_VERIFICATION=YOUR-BING-TOKEN
NEXT_PUBLIC_GA_ID=G-YOURMEASUREMENTID
```

Use only the origin for `NEXT_PUBLIC_SITE_URL` (no path/query). Rebuild after changing it. Keep `SEO_INDEXABLE=false` on staging and previews. Vercel preview deployments are also blocked even if this flag is accidentally true. On other hosts set this flag separately per environment. Redirect noncanonical hostnames and HTTP to the chosen HTTPS origin at the hosting layer, avoiding loops. Never launch publicly with localhost canonicals or indexing switched off.

Production checks:

```bash
cd frontend
npm run typecheck
npm run build
SEO_TEST_BASE_URL=https://YOUR-CONFIRMED-DOMAIN \
SEO_EXPECTED_ORIGIN=https://YOUR-CONFIRMED-DOMAIN \
SEO_EXPECT_INDEXABLE=true npm run check:seo
```

The automated smoke test examines 24 rendered pages, three languages, unique titles, descriptions, canonicals, reciprocal language links, JSON-LD, document language, eight itinerary days in HTML, permanent redirects, robots, sitemap, noindex legal pages and a genuine 404. It does not certify ranking, rich-result eligibility, full translation quality or Core Web Vitals.

Submit `/sitemap.xml` in Search Console and Bing Webmaster Tools after verifying ownership. Inspect the homepage, main tour catalogue, guide and selected tour URLs. Do not use Google's Indexing API for ordinary travel pages. Check CDN/firewall logs if crawlers cannot fetch pages. Test structured data with Schema.org Validator and Google's Rich Results Test; valid Schema.org types are not automatically supported Google rich results.

## Search targeting

Prioritise genuine travel intent and the company's existing Spanish-language positioning. Country-specific variants should wait for confirmed target markets; `es` is currently generic Spanish, not a claim of a Spanish office.

| Search theme | Primary destination | Content evidence |
| --- | --- | --- |
| Vamos a La India | `/es` and `/es/nosotros` | Consistent brand, actual company identity and contacts |
| viajes a India en español; operador turístico en Delhi | `/es` | Clear description of the business and links to actual tours |
| circuitos India Nepal | `/es/circuitos` | Complete catalogue with durations and services |
| Tríangulo Dorado 7 días; Triángulo de Oro India | `/es/circuitos/triangulo-de-oro` | User-approved display name retained; existing route preserved |
| India con Varanasi 8 días | `/es/circuitos/triangulo-de-oro-varanasi` | Day-by-day Varanasi itinerary |
| India y Nepal 11 días | `/es/circuitos/triangulo-de-oro-nepal` | Actual India–Nepal route |
| Chandigarh Shimla Manali 8 days | `/en/tours/chandigarh-shimla-manali` | Eight-day route including Amritsar |
| cómo elegir circuito India | `/es/guia-de-viaje` | Comparison table and practical answers |
| viajes a Agra / Jaipur / Varanasi | Respective destination pages | Specific attractions and linked package routes |

These are targeting hypotheses, not measured keyword volumes or difficulty scores. Broad terms such as “tourist”, “number one tourist company” and “top ten tourist companies in India” have mixed intent and strong competition. Do not claim an independent top-ten position or publish a fabricated ranking. Build evidence for the searches that match the actual service.

## Fifteen-day execution schedule

| Days | Work | Evidence to record |
| --- | --- | --- |
| 1–2 | Confirm domain, market and contacts; review content; deploy; enable indexing only on the canonical host | Successful public URL checks, robots/sitemap, verified contact links |
| 3–4 | Verify Search Console/Bing; submit sitemap; inspect priority URLs; validate structured data; check Google Business Profile ownership | Submitted sitemap, inspection reports, crawl/HTTP status |
| 5–7 | Correct incomplete English translations and itinerary inconsistencies; add genuine team details and original images; review key package pages | Reviewed content and image provenance; clear inclusion/exclusion information |
| 8–10 | Publish useful first-hand destination details and traveller questions; add internal links; request genuine reviews through the company's normal customer process | Published pages, actual reviews if received, no paid or fabricated endorsements |
| 11–13 | Review Search Console query/page data and conversion events; fix indexing exclusions, titles or mobile issues supported by evidence | Impressions, clicks, CTR, enquiries, index coverage and mobile findings |
| 14–15 | Compare against the starting baseline; inspect newly indexed pages; choose the next content improvements | Measured changes, unresolved issues and next actions—not a guaranteed rank |

No customer messages or review requests have been sent by this implementation. No recurring monitoring task has been created.

## Measurement

Use `docs/seo-measurement.csv` as a blank tracking sheet. Record country, language and device for query comparisons. Keep branded and non-branded traffic separate. Search Console average position is an aggregate, not a universal ranking; AI citations also vary by query and context.

Record: indexable vs indexed priority URLs, search impressions/clicks/CTR, query-level average position, WhatsApp/contact enquiries and actual leads. GA4 requires a real measurement ID and an end-to-end check in the deployed account. For Core Web Vitals, measure real pages using PageSpeed Insights and later field data; no performance score has been invented or claimed here.

## Reference guidance

- [Google guidance for generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): SEO fundamentals and useful, reliable content remain relevant; neither special AI files nor markup guarantee inclusion.
- [Google localized pages](https://developers.google.com/search/docs/specialty/international/localized-versions): language alternate URLs should be absolute and reciprocal.
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap): include canonical URLs and provide modification dates only when accurate.
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots): OAI-SearchBot controls search crawling, separately from model-training controls.
- [Schema.org TouristTrip](https://schema.org/TouristTrip): ordered itinerary uses ItemList. This type alone does not establish eligibility for a Google travel rich result.

## Validation performed locally

- Production build passed, including TypeScript validation.
- Rendered-page SEO smoke checks passed in local/preview configuration and isolated production/indexable configuration: 24 pages, five redirects, JSON-LD parsing, language alternates, complete 162-URL production sitemap, collapsed itinerary HTML and missing-tour 404.
- Browser screenshot verification was unavailable because the browser automation host could not be reached. No visual or Core Web Vitals score is claimed.
- No live deployment, Search Console submission, Bing submission or Business Profile change was made.
