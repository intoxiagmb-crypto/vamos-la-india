# Deployment Guide — Vamos a La India

## 1. Managed MySQL Database
- Provision a MySQL 8.0 instance with `utf8mb4` / `utf8mb4_unicode_ci` (required for Spanish accents and Devanagari Hindi text).
- Set `DB_ENGINE=mysql`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_HOST`, `MYSQL_PORT`.

## 2. Django Backend (Render / Railway / Docker)
- Set `DJANGO_DEBUG=False` and a strong `DJANGO_SECRET_KEY`.
- Configure `DJANGO_ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS` (your Vercel frontend domain).
- Configure Cloudinary credentials (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).
- Build command:
  ```bash
  pip install -r requirements.txt
  python manage.py collectstatic --noinput
  python manage.py migrate
  python manage.py seed_vamos_data
  ```
- Start command:
  ```bash
  gunicorn config.wsgi:application --bind 0.0.0.0:$PORT
  ```
- Create your admin superuser via `python manage.py createsuperuser` (never hardcode passwords).

## 3. Next.js Frontend (Vercel)
- Root directory: `frontend`
- Environment variables:
  - `NEXT_PUBLIC_API_URL=https://your-backend-domain.com/api`
  - `NEXT_PUBLIC_SITE_URL=https://www.vamosalaindia.com`
  - `NEXT_PUBLIC_GA_ID` (optional)
- Build command: `npm run build`

WhatsApp click-to-chat uses the public recipient **+91 75799 21702** and Spanish messages from `frontend/lib/agency-contact.ts`. These settings are bundled with the frontend and take precedence over CMS contact fields, so enquiries work even when the backend is unavailable. No WhatsApp API token or additional environment variable is needed. The link opens a prepared message; the visitor presses Send in WhatsApp. Update that module and redeploy to change the recipient or greeting.

## Search visibility configuration

Read [the SEO launch plan](seo-launch-plan.md) before publishing. The requested canonical domain is `https://www.vamosalaindia.com`. Read the [current deployment report](seo/deployment-report.md) for the live noindex/localhost-canonical findings, release order and analytics configuration. Set `NEXT_PUBLIC_SITE_URL` and `SEO_INDEXABLE=true` in the **frontend production** environment and rebuild. Keep indexing disabled locally and on preview hosts. Add Search Console/Bing ownership tokens if using HTML verification, then verify ownership and submit `/sitemap.xml` in those services. Business contact settings must be populated in the production CMS.

The frontend bundles its fonts locally and can use `NEXT_DIST_DIR=.next-seo-check` for isolated build verification without replacing the running development server's `.next` output.
