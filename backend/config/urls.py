from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.addons.views import AddonListView
from apps.destinations.views import DestinationDetailView, DestinationListView
from apps.faqs.views import FAQListView
from apps.gallery.views import GalleryListView
from apps.site_settings.views import (
    SEOMetadataView,
    SearchView,
    WebsiteSettingsView,
    WhatsAppClickLogCreateView,
)
from apps.testimonials.views import TestimonialListView
from apps.tours.views import TourDetailView, TourListView


class HealthCheckView(APIView):
    def get(self, request):
        return Response({"status": "ok", "service": "vamos-a-la-india-api"})


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/health/", HealthCheckView.as_view(), name="health-check"),
    path("api/tours/", TourListView.as_view(), name="tour-list"),
    path("api/tours/<slug:slug>/", TourDetailView.as_view(), name="tour-detail"),
    path("api/destinations/", DestinationListView.as_view(), name="destination-list"),
    path("api/destinations/<slug:slug>/", DestinationDetailView.as_view(), name="destination-detail"),
    path("api/addons/", AddonListView.as_view(), name="addon-list"),
    path("api/faqs/", FAQListView.as_view(), name="faq-list"),
    path("api/gallery/", GalleryListView.as_view(), name="gallery-list"),
    path("api/testimonials/", TestimonialListView.as_view(), name="testimonial-list"),
    path("api/settings/", WebsiteSettingsView.as_view(), name="website-settings"),
    path("api/seo/", SEOMetadataView.as_view(), name="seo-metadata"),
    path("api/search/", SearchView.as_view(), name="search"),
    path("api/whatsapp-clicks/", WhatsAppClickLogCreateView.as_view(), name="whatsapp-click-log"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
