# API Documentation — Vamos a La India

Base URL (local): `http://localhost:8000/api`

All public endpoints support `?language=es` (default) or `?language=hi`, with automatic fallback to Spanish if a Hindi translation is missing.

## Endpoints

| Method | Path | Query Params | Description |
|---|---|---|---|
| `GET` | `/health/` | — | Health check |
| `GET` | `/tours/` | `language`, `category`, `destination`, `featured`, `min_days`, `max_days`, `search`, `ordering` | List published tours |
| `GET` | `/tours/{slug}/` | `language` | Full tour detail (itinerary days, included/excluded services, valid add-ons, destinations, gallery, FAQs) |
| `GET` | `/destinations/` | `language`, `featured`, `country` | List published destinations |
| `GET` | `/destinations/{slug}/` | `language` | Destination detail |
| `GET` | `/addons/` | `language`, `category` | List active optional add-on experiences |
| `GET` | `/faqs/` | `language`, `tour` | List active FAQs (global or tour-specific) |
| `GET` | `/gallery/` | `language`, `category` | List active gallery images |
| `GET` | `/testimonials/` | — | List published, verified testimonials |
| `GET` | `/settings/` | — | Website & WhatsApp configuration |
| `GET` | `/seo/` | `page_key`, `language` | Page SEO metadata |
| `GET` | `/search/` | `q`, `language` | Search tours and destinations |
| `POST` | `/whatsapp-clicks/` | — | Privacy-conscious aggregate WhatsApp CTA click log |
