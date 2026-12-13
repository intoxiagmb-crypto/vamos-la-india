from django.core.exceptions import ValidationError
from django.test import TestCase
from rest_framework.test import APIClient
from apps.addons.models import Addon, TourAddon
from apps.tours.management.commands.seed_vamos_data import Command as SeedCommand
from apps.tours.models import Service, Tour


class VamosAPITests(TestCase):
    @classmethod
    def setUpTestData(cls):
        SeedCommand().handle()

    def setUp(self):
        self.client = APIClient()

    def test_fourteen_tours_seeded_bilingual(self):
        res_es = self.client.get("/api/tours/?language=es")
        res_hi = self.client.get("/api/tours/?language=hi")
        self.assertEqual(res_es.status_code, 200)
        self.assertEqual(res_hi.status_code, 200)
        self.assertEqual(len(res_es.data), 14)
        self.assertEqual(len(res_hi.data), 14)

    def test_draft_tour_hidden_from_public_api(self):
        tour = Tour.objects.get(slug="triangulo-de-oro")
        tour.status = "draft"
        tour.save()
        res = self.client.get("/api/tours/?language=es")
        self.assertEqual(len(res.data), 13)
        detail = self.client.get("/api/tours/triangulo-de-oro/?language=es")
        self.assertEqual(detail.status_code, 404)

    def test_itinerary_day_counts_match_pdfs(self):
        expected = {
            "triangulo-de-oro": 7,
            "triangulo-de-oro-varanasi": 8,
            "viaje-clasico-mistico": 11,
            "majestuoso-rajasthan": 14,
            "triangulo-de-oro-nepal": 11,
            "triangulo-de-oro-amritsar": 9,
            "triangulo-de-oro-yoga-meditacion": 11,
            "safari-de-los-tigres": 8,
            "viaje-por-india-increible": 10,
            "viaje-norte-centro-varanasi": 18,
            "descubrir-esencia-de-la-india": 9,
            "real-rajasthan": 10,
            "grandes-templos-con-playas": 14,
            "chandigarh-shimla-manali": 8,
        }
        for slug, days_count in expected.items():
            res = self.client.get(f"/api/tours/{slug}/?language=es")
            self.assertEqual(res.status_code, 200)
            self.assertEqual(len(res.data["itinerary_days"]), days_count)

    def test_cannot_attach_included_service_as_paid_addon(self):
        tour = Tour.objects.get(slug="triangulo-de-oro")
        included_svc = Service.objects.get(code="chandni_chowk_rickshaw")
        addon = Addon.objects.create(
            code="test_rickshaw_addon",
            category="cultural",
            related_service=included_svc,
        )
        with self.assertRaises(ValidationError):
            TourAddon.objects.create(tour=tour, addon=addon)

    def test_himalaya_package_route_and_translations(self):
        expected_titles = {
            "es": "Chandigarh – Shimla – Manali",
            "en": "Chandigarh – Shimla – Manali Tour",
            "hi": "चंडीगढ़ – शिमला – मनाली यात्रा",
        }
        for language, title in expected_titles.items():
            with self.subTest(language=language):
                response = self.client.get(
                    f"/api/tours/chandigarh-shimla-manali/?language={language}"
                )
                self.assertEqual(response.status_code, 200)
                data = response.data
                self.assertEqual(data["title"], title)
                self.assertEqual((data["nights"], data["days"]), (7, 8))
                self.assertEqual(
                    [d["slug"] for d in data["destinations"]],
                    ["chandigarh", "shimla", "manali", "amritsar"],
                )
                self.assertEqual(
                    [d["day_number"] for d in data["itinerary_days"]],
                    list(range(1, 9)),
                )
                self.assertTrue(all(d["description"] for d in data["itinerary_days"]))
                self.assertEqual(data["itinerary_days"][-1]["accommodation"], "—")

        for destination in ("chandigarh", "shimla", "manali", "amritsar"):
            response = self.client.get(f"/api/tours/?destination={destination}&language=en")
            self.assertIn("VAI-14", [tour["code"] for tour in response.data])

    def test_public_endpoints_ok(self):
        for endpoint in (
            "/api/health/",
            "/api/destinations/?language=es",
            "/api/addons/?language=es",
            "/api/faqs/?language=hi",
            "/api/gallery/?language=es",
            "/api/settings/",
            "/api/search/?q=Jaipur&language=es",
        ):
            res = self.client.get(endpoint)
            self.assertEqual(res.status_code, 200, f"Failed on {endpoint}")
