# Modified-file manifest

Every file in this feature branch, relative to baseline `627aee2`. Generated browser artifacts remain local and are ignored.

| File | Change |
| --- | --- |
| `.github/workflows/seo.yml` | Reproducible frontend lint/type/build/browser/SEO checks and Django tests. |
| `.gitignore` | Ignore local browser outputs. |
| `README.md` | Document all three languages, current catalogue and SEO handoff. |
| `backend/apps/core/tests.py` | Regression tests for missing/copied translations and neutral markers. |
| `backend/apps/core/translation_availability.py` | Determine eligible locales from actual translation fields and complete itineraries. |
| `backend/apps/destinations/serializers.py` | Expose destination locale availability to the frontend. |
| `backend/apps/site_settings/views.py` | Prefetch itinerary translations for search results. |
| `backend/apps/tours/serializers.py` | Expose tour locale availability to the frontend. |
| `backend/apps/tours/views.py` | Prefetch itinerary translations for catalogue availability checks. |
| `docs/deployment.md` | Audit evidence, strategy, validation or deployment documentation: deployment. |
| `docs/seo-launch-plan.md` | Audit evidence, strategy, validation or deployment documentation: seo launch plan. |
| `docs/seo/90-day-plan.md` | Audit evidence, strategy, validation or deployment documentation: 90 day plan. |
| `docs/seo/audit.md` | Audit evidence, strategy, validation or deployment documentation: audit. |
| `docs/seo/browser-validation.json` | Audit evidence, strategy, validation or deployment documentation: browser validation. |
| `docs/seo/content-strategy.md` | Audit evidence, strategy, validation or deployment documentation: content strategy. |
| `docs/seo/dependency-audit.json` | Audit evidence, strategy, validation or deployment documentation: dependency audit. |
| `docs/seo/deployment-report.md` | Audit evidence, strategy, validation or deployment documentation: deployment report. |
| `docs/seo/file-manifest.md` | Audit evidence, strategy, validation or deployment documentation: file manifest. |
| `docs/seo/lighthouse-baseline.json` | Audit evidence, strategy, validation or deployment documentation: lighthouse baseline. |
| `docs/seo/lighthouse-local.json` | Audit evidence, strategy, validation or deployment documentation: lighthouse local. |
| `docs/seo/live-crawl.json` | Audit evidence, strategy, validation or deployment documentation: live crawl. |
| `docs/seo/preview-validation.json` | Audit evidence, strategy, validation or deployment documentation: preview validation. |
| `docs/seo/pull-request.md` | Audit evidence, strategy, validation or deployment documentation: pull request. |
| `docs/seo/rendered-validation.json` | Audit evidence, strategy, validation or deployment documentation: rendered validation. |
| `docs/seo/testing-report.md` | Audit evidence, strategy, validation or deployment documentation: testing report. |
| `docs/seo/translation-report.json` | Audit evidence, strategy, validation or deployment documentation: translation report. |
| `frontend/.env.example` | Document public analytics configuration and privacy-safe account settings. |
| `frontend/app/[locale]/circuitos/[slug]/page.tsx` | Pass canonical stored slug and actual locale eligibility to detail metadata. |
| `frontend/app/[locale]/destinations/[slug]/page.tsx` | Pass canonical stored slug and actual locale eligibility to detail metadata. |
| `frontend/app/[locale]/destinos/[slug]/page.tsx` | Pass canonical stored slug and actual locale eligibility to detail metadata. |
| `frontend/app/[locale]/layout.tsx` | Replace bare GA tag with consented analytics; preserve shared layout and schemas. |
| `frontend/app/[locale]/legal/privacidad/page.tsx` | Remove unused type import identified by ESLint; retain noindex legal page. |
| `frontend/app/[locale]/legal/terminos/page.tsx` | Remove unused type import identified by ESLint; retain noindex legal page. |
| `frontend/app/[locale]/page.tsx` | Correct responsive destination image sizes, localized enquiry fallback; remove unused import. |
| `frontend/app/[locale]/tours/[slug]/page.tsx` | Pass canonical stored slug and actual locale eligibility to detail metadata. |
| `frontend/app/llms.txt/route.ts` | Optional navigation index with configured URLs and deployment-aware robots header. |
| `frontend/app/robots.ts` | Evaluate crawler rules dynamically so preview protection follows deployment settings. |
| `frontend/app/sitemap.ts` | Include only content-complete localized canonical URLs and matching alternates. |
| `frontend/components/Analytics.tsx` | Consent preferences, sanitized initial/SPA pageviews and recipient-link events. |
| `frontend/components/ContactInquiryForm.tsx` | Track valid handoff attempts; disable unavailable contact channel and show localized status. |
| `frontend/components/ContactSection.tsx` | Preserve the active language when WhatsApp falls back to the contact page. |
| `frontend/components/FloatingWhatsApp.tsx` | Retain language in fallback links; avoid logging unavailable WhatsApp clicks. |
| `frontend/components/Footer.tsx` | Optimize logo and retain locale on missing-contact fallback. |
| `frontend/components/Header.tsx` | Optimize logo and preserve language/contact logging behavior. |
| `frontend/components/HeroBannerSlider.tsx` | Responsive prioritized hero image, reduced image quality and visible initial frame. |
| `frontend/components/TourCard.tsx` | Accessible link names, tour attribution and valid-recipient click logging. |
| `frontend/components/TourInquiryBuilder.tsx` | Localize fallback, identify tour/source and log only actual recipient handoffs. |
| `frontend/components/TranslationNotice.tsx` | Visible explanation and complete-language links on unfinished detail translations. |
| `frontend/eslint.config.mjs` | Next/TypeScript flat ESLint configuration with generated-output exclusions. |
| `frontend/features/pages/AboutContent.tsx` | Preserve the active language when WhatsApp falls back to the contact page. |
| `frontend/features/pages/ContactContent.tsx` | Preserve the active language when WhatsApp falls back to the contact page. |
| `frontend/features/pages/DestinationDetailContent.tsx` | Detail WebPage schema, region navigation, actual related-tour count and translation notice. |
| `frontend/features/pages/ExperiencesContent.tsx` | Preserve the active language when WhatsApp falls back to the contact page. |
| `frontend/features/pages/TravelGuideContent.tsx` | Localized direct answers, sources, visible organizational byline/date and Article schema. |
| `frontend/features/tours/TourDetailContent.tsx` | Detail WebPage schema, translation notice and localized contact fallback. |
| `frontend/lib/analytics.ts` | Typed allowlisted events without customer details or fabricated booking conversions. |
| `frontend/lib/api.ts` | Authoritative 404/410 handling, bounded fetch, locale availability, region records/filtering. |
| `frontend/lib/seo/config.ts` | Use requested canonical public origin instead of localhost as the unset default. |
| `frontend/lib/seo/metadata.ts` | Eligibility-aware alternates/noindex and concise descriptions. |
| `frontend/lib/seo/planning-copy.ts` | ES/EN/HI travel planning questions and official safety/entry/weather sources. |
| `frontend/lib/seo/regions.ts` | Original localized Rajasthan/Nepal guides mapped to actual destination/tour coverage. |
| `frontend/lib/seo/schema.ts` | Article/ImageObject and detail WebPage entities with stable references. |
| `frontend/lib/seo/translation-availability.ts` | Detect missing/copied fallback prose without rejecting neutral punctuation. |
| `frontend/lib/types.ts` | Add available_locales to tour/destination contracts. |
| `frontend/lib/whatsapp.ts` | Validate recipient format/country code and provide safe localized contact fallback. |
| `frontend/next.config.ts` | Explicit production configuration guard and AVIF/WebP image output. |
| `frontend/package-lock.json` | Lock reproducible dependencies; remove one-off Lighthouse tool from application tree. |
| `frontend/package.json` | Noninteractive checks, browser test tooling and compatible PostCSS security patch. |
| `frontend/playwright.config.ts` | Mobile Chromium settings, portable browser path and machine-readable test output. |
| `frontend/postcss.config.mjs` | Named configuration export for clean lint validation. |
| `frontend/scripts/check-seo.mjs` | Crawl 168 content pages plus internal links; metadata/schema/redirect/sitemap/preview checks. |
| `frontend/scripts/check-translations.mjs` | Machine-readable copied-source inventory; optional strict release gate. |
| `frontend/styles/globals.css` | Disable smooth programmatic scrolling on touch devices to keep enquiry tap targets stable. |
| `frontend/tailwind.config.ts` | Darker muted text to meet measured contrast requirements. |
| `frontend/tests/api-fixture.mjs` | Loopback-only synthetic settings and CMS-unpublish fixture; never deployed. |
| `frontend/tests/site.spec.ts` | Mobile languages/menu, privacy/consent/forms/tours, desktop layout and authoritative 404 tests. |
