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
