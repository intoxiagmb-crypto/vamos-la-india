# Fix production SEO configuration and multilingual search eligibility

The live site currently blocks indexing, emits localhost canonical URLs and advertises English detail pages containing copied Spanish prose. This change adds production configuration safeguards, content-based locale eligibility for metadata/sitemaps, a visible translation notice and real 404 handling without changing existing tour URLs or the visual identity.

It also adds localized India/Nepal planning answers, Rajasthan/Nepal destination guides, editorial Article/ImageObject metadata, an optional llms.txt index, consented GA4 enquiry handoffs, responsive image/accessibility fixes, browser/SEO CI, and a complete audit/release/content/90-day plan. Customer fields and WhatsApp URLs are excluded from app analytics; enquiries are never counted as purchases.

Validation: TypeScript, ESLint, production build, full 168-page/174-link production and preview checks, reciprocal hreflang, exact eligible sitemap, JSON-LD and server-rendered itineraries, browser interaction/privacy tests and Django tests. See `docs/seo/testing-report.md` for final results and measured performance limits.

Review as a draft. Production still needs corrected hosting environment, verified business contacts, real analytics/webmaster configuration, 42 completed English detail translations and a post-deployment field-performance check. No production deployment is part of this PR. The current fallback sitemap deliberately contains 126 eligible URLs while preserving all 168 content routes.
