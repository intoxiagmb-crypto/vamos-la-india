from apps.core.translation_availability import tour_locales
from rest_framework import serializers
from apps.core.models import get_translation_with_fallback
from apps.destinations.serializers import DestinationSerializer
from .models import Tour, TourService


class TourListSerializer(serializers.ModelSerializer):
    available_locales = serializers.SerializerMethodField()

    def get_available_locales(self, obj):
        return tour_locales(obj)

    title = serializers.SerializerMethodField()
    subtitle = serializers.SerializerMethodField()
    duration_label = serializers.SerializerMethodField()
    destinations_summary = serializers.SerializerMethodField()
    short_description = serializers.SerializerMethodField()
    highlights = serializers.SerializerMethodField()
    image = serializers.SerializerMethodField()
    destinations = serializers.SerializerMethodField()

    class Meta:
        model = Tour
        fields = [
            "available_locales",
            "id",
            "code",
            "slug",
            "slug_hi",
            "nights",
            "days",
            "category",
            "is_featured",
            "display_order",
            "image",
            "title",
            "subtitle",
            "duration_label",
            "destinations_summary",
            "short_description",
            "highlights",
            "destinations",
        ]

    def _tr(self, obj):
        lang = self.context.get("language", "es")
        return get_translation_with_fallback(obj.translations.all(), lang)

    def get_title(self, obj):
        tr = self._tr(obj)
        return tr.title if tr else obj.slug

    def get_subtitle(self, obj):
        tr = self._tr(obj)
        return tr.subtitle if tr else ""

    def get_duration_label(self, obj):
        tr = self._tr(obj)
        return tr.duration_label if tr else f"{obj.nights} Noches / {obj.days} Días"

    def get_destinations_summary(self, obj):
        tr = self._tr(obj)
        return tr.destinations_summary if tr else ""

    def get_short_description(self, obj):
        tr = self._tr(obj)
        return tr.short_description if tr else ""

    def get_highlights(self, obj):
        lang = self.context.get("language", "es")
        qs = [h for h in obj.highlights.all() if h.language == lang]
        if not qs:
            qs = [h for h in obj.highlights.all() if h.language == "es"]
        return [h.text for h in sorted(qs, key=lambda x: x.display_order)]

    def get_image(self, obj):
        if obj.hero_image:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.hero_image.url) if request else obj.hero_image.url
        return obj.hero_image_url

    def get_destinations(self, obj):
        lang = self.context.get("language", "es")
        links = sorted(obj.destination_links.all(), key=lambda x: x.visit_order)
        result = []
        for link in links:
            d = link.destination
            tr = get_translation_with_fallback(d.translations.all(), lang)
            result.append({"slug": d.slug, "name": tr.name if tr else d.slug, "country": d.country})
        return result


class TourDetailSerializer(TourListSerializer):
    full_description = serializers.SerializerMethodField()
    transport_info = serializers.SerializerMethodField()
    accommodation_info = serializers.SerializerMethodField()
    content_notes = serializers.SerializerMethodField()
    itinerary_days = serializers.SerializerMethodField()
    included_services = serializers.SerializerMethodField()
    excluded_services = serializers.SerializerMethodField()
    addons = serializers.SerializerMethodField()
    destination_cards = serializers.SerializerMethodField()
    gallery = serializers.SerializerMethodField()
    faqs = serializers.SerializerMethodField()

    class Meta(TourListSerializer.Meta):
        fields = TourListSerializer.Meta.fields + [
            "full_description",
            "transport_info",
            "accommodation_info",
            "content_notes",
            "itinerary_days",
            "included_services",
            "excluded_services",
            "addons",
            "destination_cards",
            "gallery",
            "faqs",
        ]

    def get_full_description(self, obj):
        tr = self._tr(obj)
        return tr.full_description if tr else ""

    def get_transport_info(self, obj):
        tr = self._tr(obj)
        return tr.transport_info if tr else ""

    def get_accommodation_info(self, obj):
        tr = self._tr(obj)
        return tr.accommodation_info if tr else ""

    def get_content_notes(self, obj):
        tr = self._tr(obj)
        return tr.content_notes if tr else ""

    def get_itinerary_days(self, obj):
        lang = self.context.get("language", "es")
        days = sorted([d for d in obj.itinerary_days.all() if not d.is_deleted], key=lambda x: x.day_number)
        out = []
        for day in days:
            tr = get_translation_with_fallback(day.translations.all(), lang)
            start_name = ""
            end_name = ""
            if day.start_destination:
                st = get_translation_with_fallback(day.start_destination.translations.all(), lang)
                start_name = st.name if st else day.start_destination.slug
            if day.end_destination:
                et = get_translation_with_fallback(day.end_destination.translations.all(), lang)
                end_name = et.name if et else day.end_destination.slug
            img = day.image.url if day.image else day.image_url
            out.append({
                "id": day.id,
                "day_number": day.day_number,
                "title": tr.title if tr else f"Día {day.day_number:02d}",
                "description": tr.description if tr else "",
                "activities": tr.activities if tr else "",
                "transportation": tr.transportation if tr else "",
                "accommodation": tr.accommodation if tr else "",
                "meals": day.meals,
                "start_destination": start_name,
                "end_destination": end_name,
                "image": img,
            })
        return out

    def _services_by_type(self, obj, service_type):
        lang = self.context.get("language", "es")
        links = [
            l for l in obj.service_links.all()
            if l.service_type == service_type and l.service.is_active
        ]
        links.sort(key=lambda x: x.display_order)
        items = []
        for link in links:
            tr = get_translation_with_fallback(link.service.translations.all(), lang)
            items.append({
                "code": link.service.code,
                "name": tr.name if tr else link.service.code,
                "description": tr.description if tr else "",
            })
        return items

    def get_included_services(self, obj):
        return self._services_by_type(obj, TourService.ServiceType.INCLUDED)

    def get_excluded_services(self, obj):
        return self._services_by_type(obj, TourService.ServiceType.EXCLUDED)

    def get_addons(self, obj):
        lang = self.context.get("language", "es")
        included_service_ids = {
            l.service_id
            for l in obj.service_links.all()
            if l.service_type == TourService.ServiceType.INCLUDED
        }
        links = sorted(
            [l for l in obj.addon_links.all() if l.addon.is_active],
            key=lambda x: x.display_order,
        )
        items = []
        for link in links:
            addon = link.addon
            if addon.related_service_id and addon.related_service_id in included_service_ids:
                continue
            tr = get_translation_with_fallback(addon.translations.all(), lang)
            effective_price = link.override_price if link.override_price is not None else addon.price
            items.append({
                "id": addon.id,
                "code": addon.code,
                "category": addon.category,
                "name": tr.name if tr else addon.code,
                "description": tr.description if tr else "",
                "image": addon.image.url if addon.image else addon.image_url,
                "price": str(effective_price) if effective_price is not None else None,
                "currency": addon.currency,
                "pricing_type": addon.pricing_type,
                "duration": addon.duration,
                "is_available": addon.is_available,
                "is_recommended": link.is_recommended,
            })
        return items

    def get_destination_cards(self, obj):
        links = sorted(obj.destination_links.all(), key=lambda x: x.visit_order)
        dests = [l.destination for l in links if not l.destination.is_deleted]
        return DestinationSerializer(dests, many=True, context=self.context).data

    def get_gallery(self, obj):
        lang = self.context.get("language", "es")
        imgs = [i for i in obj.gallery_images.all() if i.is_active]
        return [
            {
                "id": img.id,
                "image": img.image.url if img.image else img.image_url,
                "caption": img.caption_hi if lang == "hi" and img.caption_hi else img.caption_es,
                "alt": img.alt_hi if lang == "hi" and img.alt_hi else img.alt_es,
                "category": img.category,
            }
            for img in imgs
        ]

    def get_faqs(self, obj):
        lang = self.context.get("language", "es")
        faqs = [f for f in obj.faqs.all() if f.is_active]
        out = []
        for faq in faqs:
            tr = get_translation_with_fallback(faq.translations.all(), lang)
            if tr:
                out.append({"id": faq.id, "question": tr.question, "answer": tr.answer})
        return out
