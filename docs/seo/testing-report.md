# Technical validation — 14 December 2026

The working branch preserves the existing visual identity and catalogue URLs. This is a review build, not a live release. The initial public crawl and local checks are distinct datasets.

| Check | Result / evidence |
| --- | --- |
| Public pre-change crawl | 172 URLs; zero fetch failures; 170 HTML responses all noindex and localhost canonicals; robots blocked `/`; empty sitemap. `live-crawl.json` |
| TypeScript | `npm run typecheck` passed |
| ESLint | `npm run lint` passed, no warnings/errors after configuration and fixes |
| Production build | `npm run build` passed, Next.js 15.5.29; dynamic robots/sitemap; no network font dependency |
| Production rendered checks | 168 ES/EN/HI content pages, 174 unique internal link paths, 126 eligible sitemap URLs; unique titles/descriptions, self canonicals, reciprocal alternates and x-default; `rendered-validation.json` |
| Preview checks | Same 168 pages/174 links; all noindex, blocked robots, empty sitemap, even with SEO_INDEXABLE=true when VERCEL_ENV=preview; `preview-validation.json` |
| Structured data | Every page's JSON-LD parsed; one TravelAgency, no duplicate top-level IDs, no fabricated rating/review; complete ordered trip descriptions present in rendered HTML |
| Existing routes | All 14 tours × 3 languages, all 32 existing destinations × 3 languages, all primary pages preserved; two new regions × 3 languages also tested |
| Redirects and errors | Five permanent 308 routes verified; language aliases preserve query strings; unknown locale/tour/destination return 404; legal summaries noindex |
| Translation release | 13 English tours contain 140 copied day descriptions; 29 English destinations have copied history/attractions. These 42 detail pages stay accessible with notices but are excluded from hreflang/sitemap. Native review still needed for all languages |
| Django | 10 tests pass, including existing seed/translation/filter tests and new eligibility regressions; only existing missing-local-staticfiles warning |
| Dependency audit | Zero reported vulnerabilities across installed project dependencies after compatible PostCSS patch; temporary Lighthouse tool removed from project |
| Search Console/GA4 accounts | Not available. No actual index-membership, live-event-delivery or demand-volume claim |

## Browser coverage

Tests cover three mobile language layouts, one H1, no horizontal overflow, menu open/close, visible source/editorial information, consent before tag loading, one pageview per navigation, withdrawal, form validation, sanitized events, a tour-specific WhatsApp attempt, desktop regional navigation and a genuine CMS 404 for a slug still present in the bundled catalogue. The synthetic WhatsApp recipient is intercepted; no message or real enquiry was sent. Results are written to local `frontend/test-results/results.json` and uploaded by CI. Screenshots are generated there, not shipped as application assets.

All seven browser tests passed after the touch-scroll fix. Final status is recorded in `browser-validation.json` after the final touch-scroll fix. The CI workflow has been prepared; remote CI execution depends on publishing the branch.

## Measured mobile lab performance

Lighthouse 12.8.2, Chrome headless, default simulated mobile throttling. These are **different environments**, so this is not a controlled estimate of production improvement.

| Metric | Existing live ES home | Revised local ES home |
| --- | ---: | ---: |
| Performance score | 72 | 91 |
| Accessibility score | 96 | 100 |
| SEO score | 69 | 100 |
| LCP | 8.73 s | 3.49 s |
| CLS | 0 | 0 |
| Total blocking time | 110.5 ms | 16 ms |

The revised run follows responsive image, AVIF/WebP, hero-visibility, contrast and accessible-name fixes; the final touch-scroll correction was made afterward. **LCP still misses the ≤2.5 s target.** TBT is not INP. No field INP or 75th-percentile CWV dataset was available. Re-measure deployed home, tour, destination and guide templates, inspect image delivery/TTFB and use field data when available. Local lab results do not establish a mobile field pass.

## Failures found and resolved during validation

- Initial `next lint` required interactive configuration. Added a reproducible ESLint CLI/config.
- First full metadata crawl exposed independent English route files missing the locale-eligibility options. Applied the same metadata contract to both route families.
- Translation checking initially treated the neutral `—` accommodation marker as copied language. Exempted nonletter markers and added a regression test.
- Mobile consent buttons were obscured by the fixed contact bar. Added bottom clearance and verified the controls.
- Mobile tour taps after field focus changes were landing on the surrounding page during smooth scrolling. Reproduced the event target; disabled smooth scrolling for coarse-pointer devices and retained normal keyboard/desktop operation.
- Local sandbox DNS/listen restrictions and Python CA-store setup initially prevented crawling/serving. Authorized network/loopback execution and the OS certificate store resolved those environment issues.
- Runtime PostCSS advisories were patched without a major Next.js migration. One-off Lighthouse dependencies were removed from the application tree.

## Remaining validation limits

Public production configuration and real contacts still require deployment/operator action. English translations remain unfinished and deliberately unpublished to search. Keyword volume, exact Google indexing, real GA4 delivery, confirmed CRM leads/bookings, named author verification, external reviews and field CWV cannot be established from the current repository. Schema parsing/consistency checks are not a substitute for deployed Schema.org/Google validator review. No rankings, rich results or AI recommendations are guaranteed.
