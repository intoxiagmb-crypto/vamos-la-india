# Technical SEO audit — 14 December 2026

Baseline: local main commit `627aee2`, clean worktree; 182 tracked frontend/backend/documentation files. Audit completed before implementation changes. Live crawl evidence is in `live-crawl.json`; this records public responses, not Google index membership.

## Architecture and existing strengths

Next.js **15.5.29** installed/locked (package range ^15.1.6), App Router, React 19, TypeScript. Shared server-rendered content components with Spanish route aliases and English/Hindi routes; client islands for forms, carousel and filters. Django 5.2/DRF/Admin CMS; MySQL 8 production, SQLite development; Cloudinary/local media. Vercel frontend; documented Render/Railway/Gunicorn backend and Docker Compose. No repository CI workflow or booking/payment backend. Catalogue fallback: 14 tours, 32 destinations, 148 itinerary days per language.

Already implemented: canonical URL helpers, ES/EN/HI/x-default alternates, OG/Twitter, sitemap, robots, breadcrumbs, TravelAgency/WebSite/TouristTrip/TouristDestination JSON-LD, visible itinerary answers, local fonts, responsive layouts, image component. Keep branding, CMS, business flows and all canonical route slugs.

## Prioritized findings

| Priority | Finding / evidence | Action |
| --- | --- | --- |
| Critical | English fallback has **140/148 Spanish day descriptions**, 29/32 Spanish destination histories and attraction summaries. English seed explicitly copies Spanish fields; all are currently advertised as English hreflang targets. | Gate search eligibility using actual translation completeness; retain accessible URLs and content; translate and review before activation. |
| Critical | Missing contact data falls back to `wa.me/?text=…`, a share link with no business recipient. | Route unconfigured enquiries to contact page, disclose unavailable channel, never record these as leads. Populate real CMS contact data. |
| High | No GA4 enquiry events; generic tag only. Direct server-rendered WhatsApp anchors bypass click logger. | Central privacy-limited measurement of actual WhatsApp handoffs and validated form submissions; distinguish from confirmed lead/booking. |
| High | API 404 responses return bundled fallback records, potentially resurrecting unpublished/deleted tours. | Authoritative 404 must remain missing; reserve fallback for connectivity/server failure. |
| High | Sitemap uses Spanish catalogue to generate every language without checking counterpart availability. | Generate shared reciprocal alternates from eligible per-language records. |
| High | `npm run lint` invokes interactive setup: ESLint/config absent. Baseline typecheck passes. | Add noninteractive ESLint and reproducible CI/check commands. |
| High | Homepage LCP image is raw `<img>` and initially opacity zero in a motion container. | Responsive next/image, initial visible frame, retain carousel design. Measure browser result. |
| Medium | No safety, season, visa, family/couple or private-tour guidance in planning guide. | Extend existing guide with factual direct answers and primary-source links in all three languages. |
| Medium | Article editorial provenance and region-level Rajasthan/Nepal navigation missing. | Add visible editorial basis and useful region guides connected to existing destinations/tours; do not invent personal authors. |
| Medium | No guaranteed lead persistence, checkout or purchase data exists. | Document CRM-confirmed conversion integration; never emit purchase/begin_checkout from contact clicks. |
| Medium | No authenticated Search Console, demand export, GA4 access or independent review evidence supplied. | Leave volumes/index membership/field CWV unmeasured; publish owner actions and 90-day reporting plan. |
| Low | README still describes two languages; launch report predates this audit. | Update project instructions, migration map, validation and file manifest. |

## URL preservation and verification boundaries

Keep `/es/circuitos/{slug}`, `/en/tours/{slug}`, `/hi/tours/{slug}` and destination slugs. Existing language route aliases use HTTP 308 (permanent and method-preserving); do not replace a working permanent redirect solely to change its status to 301. No evidence supports redirecting arbitrary historical root paths. Export Search Console pages, sitemap history, backlinks and server logs before a wider migration. Unknown URLs stay 404.

The public site was inaccessible through the search fetcher and restricted shell DNS. An authorized network fetch succeeded: root 308 to `/es`, HTTP 200, Vercel. Crawl uses the OS CA store; the first Python attempt failed locally due to missing issuer certificates, not a diagnosed site TLS defect. `site:` search returned no relevant domain result; that is **not** proof of zero indexed pages. Browser lab measurements and production build verification follow implementation and are recorded separately. No field CWV, measured keyword volume, business address, review, ranking or deployment is claimed.

## Completed public crawl

172 reachable URLs fetched; zero fetch errors. 170 HTML responses (including root aliases) all carried `noindex, follow`; all canonical targets used `http://localhost:3000`. Live robots.txt disallows `/` for all agents and sitemap contains zero URLs. This is the highest-priority **critical launch blocker**. The source defaults to localhost when the public origin is missing and intentionally disables indexing until explicitly enabled. Correct the production frontend environment and rebuild after review; do not disable preview protection. Crawl found no missing image alt attributes. Index status still requires Search Console. Raw evidence was collected before changing implementation.
