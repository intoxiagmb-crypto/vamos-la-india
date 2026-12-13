# Travel blog release

Prepared 14 December 2026. Branch: `feat/travel-blog`, based on `750b81f`.

## Pages and content

Separate `/es/blog`, `/en/blog` and `/hi/blog` collections, with four complete articles per language (12 article URLs). Each article contains ten substantive sections, a short answer, selection/method information, a planning section, three questions and answers, relevant tour/destination links and a contact invitation.

| Slug (under each locale's `/blog/`) | Purpose |
| --- | --- |
| `india-travel-companies` | Ten real companies with India holiday catalogues and official links; alphabetic comparison, not an invented quality ranking |
| `choose-travel-agency-india` | Ten questions to compare the actual contract, language coverage and inclusions |
| `rajasthan-places-to-visit` | Ten destination choices and guidance for building a manageable route |
| `agra-tour-planning` | Ten planning points covering the Taj Mahal, other visits, transfers and guiding |

The company article addresses “top 10 travel agencies in India” intent without declaring an unsupported winner. Vamos a La India is disclosed as the publisher and tour seller; its enquiry invitation is separate from the comparison. These are editorial articles, not firsthand reviews. No invented ratings, awards, prices, testimonials or search-position promises are included. No search-volume or competition dataset was available; topic selection follows the requested subjects and visitor questions, not measured keyword volume.

## Site integration

- Blog links in desktop/mobile navigation, footer, travel guide and `llms.txt`.
- Server-rendered collection and article routes; no additional library or client-side content fetch.
- Scoped journal CSS, responsive cards, numbered article sections, table of contents, visible source links and keyboard focus states.
- Localized titles/descriptions, canonical URLs, reciprocal hreflang, article Open Graph metadata, BlogPosting/CollectionPage and breadcrumbs.
- New canonical pages included in the existing sitemap, respecting the existing production/preview indexing rules. Unknown article slugs return 404.
- Existing tour, destination and enquiry routes retained. Related individual tours only link when the catalogue marks their language available; the tour listing and relevant destination remain accessible.
- No Django model, database migration or dependency change. Blog content is repository-managed, not a new CMS editor.

## Sources and content maintenance

Official company links are attached to each relevant entry in the English source data and shared with the equivalent translated entry. Destination selection is checked against [Rajasthan Tourism](https://www.tourism.rajasthan.gov.in/tourist-destinations.html). Agra details link to the [Taj Mahal visitor site](https://www.tajmahal.gov.in/), [Agra district tourism](https://agra.nic.in/tourist-places/) and the [official Fatehpur Sikri guide](https://www.tajmahal.gov.in/fatehpur-sikri.aspx).

Edit `frontend/lib/blog/en.json`, `es.json` and `hi.json` together. Preserve matching slugs and item order because official sources are shared by article slug and item position. If adding a post, supply a complete translation in all three files and a matching category, ten entries, planning section and questions. The sitemap and article lists derive from these files. Update publication/modification handling when publishing later batches; the current batch date is explicitly 2026-12-14, not a date regenerated on each request. Recheck external links and time-sensitive visitor information before revising content. Reassess a dedicated CMS workflow when nontechnical editors need to publish regularly.

## Validation

- Production build, TypeScript, ESLint and ten SEO configuration tests passed.
- Full rendered checks passed for 183 pages and 189 internal links in both production and preview configurations.
- Production sitemap: 141 eligible URLs, including 15 new blog collection/article URLs. Preview sitemap: zero URLs; preview pages remain noindex even with an explicit indexing flag.
- All 12 Playwright tests passed, covering blog navigation in three languages, all 12 articles, table-of-contents targets, locale switching, contact links, desktop navigation, 320px layout, and existing enquiry/consent/CMS behaviours. Desktop and mobile screenshots were visually reviewed.
- No real customer message was sent: browser checks used the existing loopback fixture and intercepted WhatsApp handoffs.

## Release

Review the feature branch, merge it to `main`, then let Vercel build the merged commit. No new environment variables are required. No production deployment or search-console submission was made as part of preparing this feature. Search visibility and enquiries should be measured after release; the feature does not establish a number-one ranking.
