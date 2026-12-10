from rest_framework import generics
from rest_framework.exceptions import NotFound
from apps.core.models import PublishStatus
from .models import Destination
from .serializers import DestinationSerializer


class DestinationListView(generics.ListAPIView):
    serializer_class = DestinationSerializer
    pagination_class = None

    def get_queryset(self):
        qs = Destination.objects.filter(
            status=PublishStatus.PUBLISHED,
            is_deleted=False,
        ).prefetch_related("translations", "tour_links__tour")
        featured = self.request.query_params.get("featured")
        if featured in ("true", "1"):
            qs = qs.filter(is_featured=True)
        country = self.request.query_params.get("country")
        if country:
            qs = qs.filter(country__iexact=country)
        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["language"] = self.request.query_params.get("language", "es")
        return ctx


class DestinationDetailView(generics.RetrieveAPIView):
    serializer_class = DestinationSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return Destination.objects.filter(
            status=PublishStatus.PUBLISHED,
            is_deleted=False,
        ).prefetch_related("translations", "tour_links__tour")

    def get_object(self):
        obj = super().get_object()
        if not obj:
            raise NotFound("Destination not found.")
        return obj

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["language"] = self.request.query_params.get("language", "es")
        return ctx
