from django.db.models import Q
from rest_framework import generics
from rest_framework.exceptions import NotFound
from apps.core.models import PublishStatus
from .models import Tour
from .serializers import TourDetailSerializer, TourListSerializer


class TourListView(generics.ListAPIView):
    serializer_class = TourListSerializer
    pagination_class = None

    def get_queryset(self):
        qs = (
            Tour.objects.filter(status=PublishStatus.PUBLISHED, is_deleted=False)
            .prefetch_related(
                "translations",
                "highlights",
                "itinerary_days__translations",
                "destination_links__destination__translations",
            )
        )
        category = self.request.query_params.get("category")
        if category:
            qs = qs.filter(category=category)
        destination = self.request.query_params.get("destination")
        if destination:
            qs = qs.filter(destination_links__destination__slug=destination).distinct()
        featured = self.request.query_params.get("featured")
        if featured in ("true", "1"):
            qs = qs.filter(is_featured=True)
        min_days = self.request.query_params.get("min_days")
        max_days = self.request.query_params.get("max_days")
        if min_days and min_days.isdigit():
            qs = qs.filter(days__gte=int(min_days))
        if max_days and max_days.isdigit():
            qs = qs.filter(days__lte=int(max_days))
        search = self.request.query_params.get("search")
        if search:
            qs = qs.filter(
                Q(translations__title__icontains=search)
                | Q(translations__destinations_summary__icontains=search)
                | Q(translations__short_description__icontains=search)
            ).distinct()
        ordering = self.request.query_params.get("ordering")
        if ordering in ("days", "-days", "nights", "-nights", "display_order"):
            qs = qs.order_by(ordering)
        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["language"] = self.request.query_params.get("language", "es")
        return ctx


class TourDetailView(generics.RetrieveAPIView):
    serializer_class = TourDetailSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return Tour.objects.filter(
            status=PublishStatus.PUBLISHED,
            is_deleted=False,
        ).prefetch_related(
            "translations",
            "highlights",
            "destination_links__destination__translations",
            "itinerary_days__translations",
            "itinerary_days__start_destination__translations",
            "itinerary_days__end_destination__translations",
            "service_links__service__translations",
            "addon_links__addon__translations",
            "gallery_images",
            "faqs__translations",
        )

    def get_object(self):
        slug = self.kwargs.get("slug")
        qs = self.get_queryset()
        obj = qs.filter(Q(slug=slug) | Q(slug_hi=slug)).first()
        if not obj:
            raise NotFound("Tour not found.")
        return obj

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["language"] = self.request.query_params.get("language", "es")
        return ctx
