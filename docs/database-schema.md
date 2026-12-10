# Database Schema — Vamos a La India

The relational database is designed for MySQL 8.0 (InnoDB, `utf8mb4_unicode_ci` to support Spanish accents and Devanagari Hindi script) via Django ORM.

## Tables (24 Normalized Entities)

1. **`users`** (`accounts.User`): Custom Django user model with role-based permissions (`superadmin`, `editor`, `reviewer`) for CMS access only.
2. **`tours`** (`tours.Tour`): Core tour package (`code`, `slug`, `nights`, `days`, `category`, `is_featured`, `status` [`draft`/`published`], `hero_image`, `display_order`, `is_deleted`, timestamps).
3. **`tour_translations`** (`tours.TourTranslation`): `(tour_id, language)` unique; `title`, `subtitle`, `duration_label`, `destinations_summary`, `short_description`, `full_description`, `transport_info`, `accommodation_info`, `content_notes`.
4. **`destinations`** (`destinations.Destination`): `slug`, `country`, `hero_image`, `map_url`, `is_featured`, `status`, `display_order`, `is_deleted`.
5. **`destination_translations`** (`destinations.DestinationTranslation`): `(destination_id, language)` unique; `name`, `tagline`, `description`, `history`, `attractions_summary`.
6. **`tour_destinations`** (`tours.TourDestination`): `(tour_id, destination_id)` unique; `visit_order`, `is_overnight`.
7. **`itineraries`** (`itineraries.ItineraryDay`): `(tour_id, day_number)` unique; `start_destination_id`, `end_destination_id`, `image`, `meals`, `is_deleted`.
8. **`itinerary_translations`** (`itineraries.ItineraryDayTranslation`): `(itinerary_id, language)` unique; `title`, `description`, `activities`, `transportation`, `accommodation`.
9. **`tour_highlights`** (`tours.TourHighlight`): `(tour_id, language, display_order)`; `text`.
10. **`services`** (`tours.Service`): Master catalog of included/excluded/optional services (`code`, `default_type` [`included`/`excluded`], `is_active`).
11. **`service_translations`** (`tours.ServiceTranslation`): `(service_id, language)` unique; `name`, `description`.
12. **`tour_services`** (`tours.TourService`): `(tour_id, service_id)` unique; `service_type` (`included` | `excluded`), `display_order`.
13. **`addons`** (`addons.Addon`): Optional experiences (`code`, `category` [10 categories], `price`, `currency`, `pricing_type`, `duration`, `is_available`, `is_active`, `image`, `related_service_id`).
14. **`addon_translations`** (`addons.AddonTranslation`): `(addon_id, language)` unique; `name`, `description`.
15. **`tour_addons`** (`addons.TourAddon`): `(tour_id, addon_id)` unique; `override_price`, `is_recommended`, `display_order`. Enforces validation that `addon.related_service` is not already `included` in `tour_services`.
16. **`galleries`** (`gallery.Gallery`): Named gallery collections (`slug`, `category`, `title_es`, `title_hi`, `is_active`).
17. **`gallery_images`** (`gallery.GalleryImage`): `gallery_id`, `tour_id` (nullable), `destination_id` (nullable), `image`, `category`, `caption_es`, `caption_hi`, `alt_es`, `alt_hi`, `display_order`, `is_active`.
18. **`faqs`** (`faqs.FAQ`): `tour_id` (nullable for global FAQs), `display_order`, `is_active`.
19. **`faq_translations`** (`faqs.FAQTranslation`): `(faq_id, language)` unique; `question`, `answer`.
20. **`testimonials`** (`testimonials.Testimonial`): `author_name`, `author_country`, `tour_id` (nullable), `language`, `rating`, `quote`, `is_verified`, `status` (`draft`/`published`), `created_at`.
21. **`website_settings`** (`site_settings.WebsiteSettings`): Singleton configuration (`brand_name`, `logo`, `favicon`, `whatsapp_number`, `whatsapp_country_code`, `email`, `office_address`, `default_language`, `whatsapp_template_es`, `whatsapp_template_hi`, `general_message_es`, `general_message_hi`, `google_analytics_id`, `instagram_url`, `facebook_url`, `youtube_url`).
22. **`seo_metadata`** (`site_settings.SEOMetadata`): `(page_key, language)` or `(content_type, object_id, language)` for `meta_title`, `meta_description`, `og_title`, `og_description`, `og_image`, `canonical_path`.
23. **`admin_activity_logs`** (`site_settings.AdminActivityLog`): Audit trail of CMS actions (`user_id`, `action`, `model_name`, `object_id`, `summary`, `created_at`).
24. **`whatsapp_click_logs`** (`site_settings.WhatsAppClickLog`): Privacy-conscious aggregate click tracking (`tour_id`, `language`, `source_page`, `created_at` — stores no PII).
