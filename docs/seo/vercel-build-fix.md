# Vercel production build fix

The production deployment of main commit `8159db5` stopped while loading `next.config.ts`. The guard added in the previous SEO change required both `NEXT_PUBLIC_SITE_URL` and `SEO_INDEXABLE`, despite the SEO module already having a known canonical-domain fallback. The npm `cache-dir` and ESLint deprecation warnings were not the fatal error.

This fix removes that configuration-time requirement and resolves defaults in the SEO module itself:

| Environment | Missing origin | Missing indexing flag |
| --- | --- | --- |
| Vercel production | `https://www.vamosalaindia.com` | Indexing enabled |
| Preview/development/custom staging | Same canonical public origin | Indexing disabled |
| Local/non-Vercel | Same canonical public origin | Indexing disabled; explicit `true` required |

Explicit `SEO_INDEXABLE=false` always wins. An explicit `true` cannot enable preview/development/custom staging indexing or indexing for localhost/example origins. Supplied custom origins are preserved and validated; malformed origins or indexing values other than `true`/`false` still produce actionable configuration errors. Blank values are treated as absent.

[Vercel documents `VERCEL_ENV` and `VERCEL_TARGET_ENV` as deployment environment identifiers available at build/runtime](https://vercel.com/docs/environment-variables/system-environment-variables). Do not infer production from `NODE_ENV=production`, since preview builds also use optimized production bundles.

## Changed files

- `frontend/next.config.ts`: remove the unconditional production SEO-variable guard.
- `frontend/lib/seo/config.ts`: production-aware defaults, explicit opt-out, preview/custom staging protection and supplied-value validation.
- `frontend/scripts/seo-config.test.mjs`: ten regression scenarios evaluating the real configuration modules in isolated environments.
- `frontend/package.json`: add `npm run test:seo-config`.
- `.github/workflows/seo.yml`: run the configuration regression suite in CI.
- `frontend/.env.example`: distinguish local overrides from production defaults.
- `docs/seo/deployment-report.md`: update the current deployment contract.
- This report: cause, changes, validation and release steps.

## Reproduce the missing-variable build

```bash
cd frontend
env -u NEXT_PUBLIC_SITE_URL -u SEO_INDEXABLE -u VERCEL_TARGET_ENV \
  VERCEL_ENV=production NEXT_PUBLIC_API_URL=http://127.0.0.1:9/api npm run build
npm run test:seo-config
npm run typecheck
npm run lint
```

The loopback API is only for isolated catalogue-fallback testing; it is not a production setting. Merge the focused fix into `main` and redeploy that newer commit, rather than retrying `8159db5`. If the Vercel dashboard already contains explicit development values such as `NEXT_PUBLIC_SITE_URL=http://localhost:3000` or `SEO_INDEXABLE=false`, update those production overrides to the real public origin and `true`; this fix intentionally respects supplied settings. No dashboard variables or production deployment were changed by this branch.

## Validation completed

- Production build passed with `VERCEL_ENV=production` and both SEO variables absent.
- Ten configuration regression tests, TypeScript and ESLint passed.
- Production rendered checks passed: 168 content pages, 174 internal-link paths and 126 sitemap URLs.
- Preview rendered checks passed: 168 content pages, 174 internal-link paths and 0 sitemap URLs.
- Preview was tested with `SEO_INDEXABLE=true`; it still returned noindex metadata, disallow-all robots and an empty sitemap.
