# System Architecture — Vamos a La India

## Overview
**Vamos a La India** is a bilingual (Spanish default, Hindi secondary) public-facing travel agency platform with a lightweight Django Admin CMS and WhatsApp Click-to-Chat conversion flow.

```
┌──────────────────────────────────┐       HTTPS / REST JSON        ┌──────────────────────────────────┐
│   Next.js App Router (Frontend)  │ ─────────────────────────────► │  Django + DRF (Backend & CMS)    │
│   • /[locale] (es | hi)          │                                │  • Public Read-Only REST API     │
│   • Tailwind CSS + Framer Motion │ ◄───────────────────────────── │  • Django Admin CMS (/admin/)    │
│   • Dynamic SEO, Sitemap, JSON-LD│                                │  • Role-Based Staff Permissions  │
└──────────────┬───────────────────┘                                └──────────────┬───────────────────┘
               │                                                                   │
               │ wa.me/PHONE?text=...                                              │ Django ORM
               ▼                                                                   ▼
┌──────────────────────────────────┐                                ┌──────────────────────────────────┐
│     WhatsApp Click-to-Chat       │                                │     MySQL 8.0 (Production)       │
│     (User-initiated send)        │                                │     SQLite (Local fallback)      │
└──────────────────────────────────┘                                └──────────────┬───────────────────┘
                                                                                   │
                                                                                   ▼
                                                                    ┌──────────────────────────────────┐
                                                                    │   Cloudinary Media / Local Media │
                                                                    └──────────────────────────────────┘
```

## Key Architectural Principles
1. **No Customer Accounts or Booking Engine:** Zero customer login, zero cart/payment tables, zero sensitive traveler document collection. All inquiries route to WhatsApp Click-to-Chat.
2. **Strict Bilingual Separation:** Every content entity (`Tour`, `Destination`, `ItineraryDay`, `Service`, `Addon`, `FAQ`) stores Spanish (`es`) and Hindi (`hi`) translations in dedicated translation tables with explicit fallback handling.
3. **No Duplicate Add-on Charging:** `TourAddon` validation prevents attaching an add-on to a tour if the corresponding service is already marked as `included` on that tour.
4. **Environment-Driven Configuration:** Secrets, database credentials, Cloudinary keys, and WhatsApp settings are loaded via environment variables or Admin `WebsiteSettings`.
