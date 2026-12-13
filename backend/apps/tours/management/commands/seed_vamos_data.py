import sys
from pathlib import Path
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.addons.models import Addon, AddonTranslation, TourAddon
from apps.destinations.models import Destination, DestinationTranslation
from apps.faqs.models import FAQ, FAQTranslation
from apps.gallery.models import Gallery, GalleryImage
from apps.itineraries.models import ItineraryDay, ItineraryDayTranslation
from apps.site_settings.models import SEOMetadata, WebsiteSettings
from apps.tours.models import (
    Service,
    ServiceTranslation,
    Tour,
    TourDestination,
    TourHighlight,
    TourService,
    TourTranslation,
)

SEED_DIR = Path(__file__).resolve().parents[4] / "database" / "seed"
if str(SEED_DIR) not in sys.path:
    sys.path.insert(0, str(SEED_DIR))

from destinations_data import DESTINATIONS  # noqa: E402
from catalog_data import ADDONS, FAQS, GALLERY_IMAGES, SERVICES  # noqa: E402
from tours_part1 import TOURS_PART1  # noqa: E402
from tours_part2 import TOURS_PART2  # noqa: E402
from tours_part3 import TOURS_PART3  # noqa: E402
from tours_part4 import TOURS_PART4  # noqa: E402
from tours_part5 import TOURS_PART5, HIMALAYA_DESTINATIONS  # noqa: E402
from english_translations import seed_english_content  # noqa: E402


class Command(BaseCommand):
    help = "Seed Vamos a La India database with tours, destinations, services, add-ons, FAQs, gallery, and settings."

    @transaction.atomic
    def handle(self, *args, **options):
        self.stdout.write("Seeding WebsiteSettings...")
        if not WebsiteSettings.objects.exists():
            WebsiteSettings.objects.create(brand_name="Vamos a La India")

        self.stdout.write("Seeding Destinations...")
        dest_map = {}
        for item in DESTINATIONS + HIMALAYA_DESTINATIONS:
            dest, _ = Destination.objects.update_or_create(
                slug=item["slug"],
                defaults={
                    "country": item["country"],
                    "hero_image_url": item["hero_image_url"],
                    "map_url": item["map_url"],
                    "is_featured": item["is_featured"],
                    "display_order": item["display_order"],
                    "status": "published",
                    "is_deleted": False,
                },
            )
            for lang in (lang for lang in ("es", "hi", "en") if lang in item):
                tr = item[lang]
                DestinationTranslation.objects.update_or_create(
                    destination=dest,
                    language=lang,
                    defaults={
                        "name": tr["name"],
                        "tagline": tr["tagline"],
                        "description": tr["description"],
                        "history": tr["history"],
                        "attractions_summary": tr["attractions_summary"],
                    },
                )
            dest_map[item["slug"]] = dest

        self.stdout.write("Seeding Services...")
        service_map = {}
        for item in SERVICES:
            svc, _ = Service.objects.update_or_create(
                code=item["code"],
                defaults={"default_type": item["default_type"], "is_active": True},
            )
            for lang in ("es", "hi"):
                ServiceTranslation.objects.update_or_create(
                    service=svc,
                    language=lang,
                    defaults={"name": item[lang], "description": ""},
                )
            service_map[item["code"]] = svc

        self.stdout.write("Seeding Add-ons...")
        addon_map = {}
        for item in ADDONS:
            rel_svc = service_map.get(item["related_service_code"]) if item["related_service_code"] else None
            addon, _ = Addon.objects.update_or_create(
                code=item["code"],
                defaults={
                    "category": item["category"],
                    "pricing_type": item["pricing_type"],
                    "duration": item["duration"],
                    "image_url": item["image_url"],
                    "related_service": rel_svc,
                    "is_available": True,
                    "is_active": True,
                },
            )
            for lang in ("es", "hi"):
                AddonTranslation.objects.update_or_create(
                    addon=addon,
                    language=lang,
                    defaults={
                        "name": item[lang]["name"],
                        "description": item[lang]["description"],
                    },
                )
            addon_map[item["code"]] = addon

        self.stdout.write("Seeding Tours & Itineraries...")
        tour_map = {}
        for tdata in TOURS_PART1 + TOURS_PART2 + TOURS_PART3 + TOURS_PART4 + TOURS_PART5:
            tour, _ = Tour.objects.update_or_create(
                code=tdata["code"],
                defaults={
                    "slug": tdata["slug"],
                    "slug_hi": tdata["slug_hi"],
                    "nights": tdata["nights"],
                    "days": tdata["days"],
                    "category": tdata["category"],
                    "hero_image_url": tdata["hero_image_url"],
                    "is_featured": tdata["is_featured"],
                    "display_order": tdata["display_order"],
                    "status": "published",
                    "is_deleted": False,
                },
            )
            tour_map[tdata["slug"]] = tour

            for lang in (lang for lang in ("es", "hi", "en") if lang in tdata):
                tr = tdata[lang]
                TourTranslation.objects.update_or_create(
                    tour=tour,
                    language=lang,
                    defaults={
                        "title": tr["title"],
                        "subtitle": tr["subtitle"],
                        "duration_label": tr["duration_label"],
                        "destinations_summary": tr["destinations_summary"],
                        "short_description": tr["short_description"],
                        "full_description": tr["full_description"],
                        "transport_info": tr["transport_info"],
                        "accommodation_info": tr["accommodation_info"],
                        "content_notes": tr["content_notes"],
                    },
                )

            TourHighlight.objects.filter(tour=tour).delete()
            for lang in (lang for lang in ("es", "hi", "en") if lang in tdata):
                for idx, text in enumerate(tdata[lang]["highlights"], start=1):
                    TourHighlight.objects.create(
                        tour=tour,
                        language=lang,
                        text=text,
                        display_order=idx,
                    )

            TourDestination.objects.filter(tour=tour).delete()
            for idx, dslug in enumerate(tdata["destination_slugs"], start=1):
                if dslug in dest_map:
                    TourDestination.objects.create(
                        tour=tour,
                        destination=dest_map[dslug],
                        visit_order=idx,
                    )

            TourService.objects.filter(tour=tour).delete()
            for idx, scode in enumerate(tdata["included_services"], start=1):
                TourService.objects.create(
                    tour=tour,
                    service=service_map[scode],
                    service_type="included",
                    display_order=idx,
                )
            for idx, scode in enumerate(tdata["excluded_services"], start=1):
                TourService.objects.create(
                    tour=tour,
                    service=service_map[scode],
                    service_type="excluded",
                    display_order=idx,
                )

            TourAddon.objects.filter(tour=tour).delete()
            for idx, acode in enumerate(tdata["addons"], start=1):
                TourAddon.objects.create(
                    tour=tour,
                    addon=addon_map[acode],
                    is_recommended=(idx <= 2),
                    display_order=idx,
                )

            for day_data in tdata["itinerary"]:
                day_obj, _ = ItineraryDay.objects.update_or_create(
                    tour=tour,
                    day_number=day_data["day"],
                    defaults={
                        "start_destination": dest_map.get(day_data["start"]),
                        "end_destination": dest_map.get(day_data["end"]),
                        "meals": day_data["meals"],
                        "is_deleted": False,
                    },
                )
                for lang in (lang for lang in ("es", "hi", "en") if lang in day_data):
                    dtr = day_data[lang]
                    ItineraryDayTranslation.objects.update_or_create(
                        itinerary=day_obj,
                        language=lang,
                        defaults={
                            "title": dtr["title"],
                            "description": dtr["description"],
                            "activities": dtr["activities"],
                            "transportation": dtr["transportation"],
                            "accommodation": dtr["accommodation"],
                        },
                    )

        self.stdout.write("Seeding FAQs...")
        for fdata in FAQS:
            faq, _ = FAQ.objects.update_or_create(
                tour=None,
                display_order=fdata["order"],
                defaults={"is_active": True},
            )
            for lang in ("es", "hi"):
                FAQTranslation.objects.update_or_create(
                    faq=faq,
                    language=lang,
                    defaults={
                        "question": fdata[lang]["question"],
                        "answer": fdata[lang]["answer"],
                    },
                )

        self.stdout.write("Seeding Gallery...")
        gallery, _ = Gallery.objects.update_or_create(
            slug="india-y-nepal",
            defaults={
                "category": "general",
                "title_es": "India y Nepal — Galería Editorial",
                "title_hi": "भारत और नेपाल — संपादकीय गैलरी",
                "is_active": True,
            },
        )
        for idx, gdata in enumerate(GALLERY_IMAGES, start=1):
            GalleryImage.objects.update_or_create(
                gallery=gallery,
                display_order=idx,
                defaults={
                    "category": gdata["category"],
                    "image_url": gdata["image_url"],
                    "alt_es": gdata["alt_es"],
                    "alt_hi": gdata["alt_hi"],
                    "caption_es": gdata["caption_es"],
                    "caption_hi": gdata["caption_hi"],
                    "tour": tour_map.get(gdata["tour_slug"]),
                    "destination": dest_map.get(gdata["destination_slug"]),
                    "is_active": True,
                },
            )

        self.stdout.write("Seeding SEO Metadata...")
        SEOMetadata.objects.update_or_create(
            page_key="home",
            language="es",
            defaults={
                "meta_title": "Vamos a La India | Circuitos Culturales por India y Nepal",
                "meta_description": "Operador turístico con sede en Delhi, India. Descubre nuestros circuitos en español por el Tríangulo Dorado, Varanasi, Rajastán y Nepal.",
                "canonical_path": "/es",
            },
        )
        SEOMetadata.objects.update_or_create(
            page_key="home",
            language="hi",
            defaults={
                "meta_title": "Vamos a La India | भारत और नेपाल की सांस्कृतिक यात्राएँ",
                "meta_description": "दिल्ली स्थित टूर ऑपरेटर। स्वर्ण त्रिभुज, वाराणसी, राजस्थान और नेपाल के प्रामाणिक सांस्कृतिक पैकेज।",
                "canonical_path": "/hi",
            },
        )

        seed_english_content()
        self.stdout.write(self.style.SUCCESS("Seed completed: 14 tours, 32 destinations, services, add-ons, FAQs, gallery (ES/HI/EN)."))
