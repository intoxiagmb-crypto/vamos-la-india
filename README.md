# Vamos a La India — Bilingual Travel Agency Platform

Production-ready, bilingual (**Spanish default** + **Hindi**) travel agency website and lightweight Admin CMS for **Vamos a La India** (India & Nepal Tour Operator based in Delhi, India).

## Architecture
- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend & CMS:** Python, Django 5.2, Django REST Framework, Django Admin
- **Database:** MySQL 8.0 (`utf8mb4`) in production, with SQLite fallback for local development
- **Media:** Cloudinary (production) / local `media/` (development)
- **Conversion:** WhatsApp Click-to-Chat (`https://wa.me/...`) with dynamic tour & add-on message builder

## Seeded PDF Tour Packages (5)
1. **Triángulo de Oro** (`VAI-01`, 06 Noches / 07 Días)
2. **Triángulo de Oro con Varanasi** (`VAI-02`, 07 Noches / 08 Días)
3. **Viaje Clásico y Místico** (`VAI-03`, 10 Noches / 11 Días)
4. **Majestuoso Rajasthan con Safari de Camello** (`VAI-04`, 13 Noches / 14 Días)
5. **Triángulo de Oro con Nepal** (`VAI-05`, 10 Noches / 11 Días)

## Local Setup

### 1. Environment Variables
Copy `.env.example` to `.env` and fill in your values (never commit `.env`).

### 2. Backend (Django)
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_vamos_data
python manage.py createsuperuser
python manage.py runserver 8000
```
- API: `http://127.0.0.1:8000/api/`
- Admin CMS: `http://127.0.0.1:8000/admin/`

### 3. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
- Spanish (default): `http://localhost:3000/es`
- Hindi: `http://localhost:3000/hi`

### 4. MySQL with Docker Compose
```bash
docker compose up -d
```

## Documentation
- [Content Audit](docs/content-audit.md)
- [Architecture](docs/architecture.md)
- [Database Schema](docs/database-schema.md)
- [API Documentation](docs/api-documentation.md)
- [Deployment Guide](docs/deployment.md)
