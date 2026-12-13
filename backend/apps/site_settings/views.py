from django.db.models import Q
from rest_framework import generics, serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView
from apps.core.models import PublishStatus
from apps.destinations.models import Destination
from apps.destinations.serializers import DestinationSerializer
from apps.tours.models import Tour
from apps.tours.serializers import TourListSerializer
from .models import SEOMetadata, WebsiteSettings, WhatsAppClickLog


class WebsiteSettingsSerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField()
    favicon_url = serializers.SerializerMethodField()
    whatsapp_full_number = serializers.SerializerMethodField()

    class Meta:
        model = WebsiteSettings
        fields = [
            "brand_name",
            "logo_url",
            "favicon_url",
            "whatsapp_country_code",
            "whatsapp_number",
            "whatsapp_full_number",
            "email",
            "office_address",
            "default_language",
            "whatsapp_template_es",
            "whatsapp_template_hi",
            "whatsapp_template_en",
            "general_message_es",
            "general_message_hi",
            "general_message_en",
            "google_analytics_id",
            "instagram_url",
            "facebook_url",
            "youtube_url",
        ]

    def get_logo_url(self, obj):
        if obj.logo:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.logo.url) if request else obj.logo.url
        return ""

    def get_favicon_url(self, obj):
        if obj.favicon:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.favicon.url) if request else obj.favicon.url
        return ""

    def get_whatsapp_full_number(self, obj):
        raw = "".join(ch for ch in (obj.whatsapp_number or "") if ch.isdigit())
        code = "".join(ch for ch in (obj.whatsapp_country_code or "") if ch.isdigit())
        if not raw:
            return ""
        if code and not raw.startswith(code):
            return f"{code}{raw}"
        return raw


class WebsiteSettingsView(APIView):
    def get(self, request):
        obj = WebsiteSettings.objects.first()
        if not obj:
            obj = WebsiteSettings.objects.create()
        serializer = WebsiteSettingsSerializer(obj, context={"request": request})
        return Response(serializer.data)


class SEOMetadataView(APIView):
    def get(self, request):
        page_key = request.query_params.get("page_key", "home")
        language = request.query_params.get("language", "es")
        obj = (
            SEOMetadata.objects.filter(page_key=page_key, language=language).first()
            or SEOMetadata.objects.filter(page_key=page_key, language="es").first()
        )
        if not obj:
            return Response({}, status=status.HTTP_200_OK)
        return Response({
            "page_key": obj.page_key,
            "language": obj.language,
            "meta_title": obj.meta_title,
            "meta_description": obj.meta_description,
            "og_title": obj.og_title,
            "og_description": obj.og_description,
            "og_image_url": obj.og_image_url,
            "canonical_path": obj.canonical_path,
        })


class SearchView(APIView):
    def get(self, request):
        q = request.query_params.get("q", "").strip()
        language = request.query_params.get("language", "es")
        if not q:
            return Response({"tours": [], "destinations": []})
        tours = (
            Tour.objects.filter(status=PublishStatus.PUBLISHED, is_deleted=False)
            .filter(
                Q(translations__title__icontains=q)
                | Q(translations__destinations_summary__icontains=q)
                | Q(translations__short_description__icontains=q)
            )
            .distinct()
            .prefetch_related("translations", "highlights", "itinerary_days__translations", "destination_links__destination__translations")
        )
        destinations = (
            Destination.objects.filter(status=PublishStatus.PUBLISHED, is_deleted=False)
            .filter(
                Q(translations__name__icontains=q)
                | Q(translations__description__icontains=q)
            )
            .distinct()
            .prefetch_related("translations", "tour_links__tour")
        )
        return Response({
            "tours": TourListSerializer(tours, many=True, context={"request": request, "language": language}).data,
            "destinations": DestinationSerializer(destinations, many=True, context={"request": request, "language": language}).data,
        })


class WhatsAppClickLogCreateView(APIView):
    def post(self, request):
        tour_slug = request.data.get("tour_slug")
        language = request.data.get("language", "es")
        source_page = str(request.data.get("source_page", ""))[:120]
        tour = Tour.objects.filter(slug=tour_slug).first() if tour_slug else None
        WhatsAppClickLog.objects.create(
            tour=tour,
            language=language if language in ("es", "hi", "en") else "es",
            source_page=source_page,
        )
        return Response({"status": "logged"}, status=status.HTTP_201_CREATED)
