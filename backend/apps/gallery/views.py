from rest_framework import generics, serializers
from .models import GalleryImage


class GalleryImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    caption = serializers.SerializerMethodField()
    alt = serializers.SerializerMethodField()
    tour_slug = serializers.SerializerMethodField()
    destination_slug = serializers.SerializerMethodField()

    class Meta:
        model = GalleryImage
        fields = [
            "id",
            "category",
            "image",
            "caption",
            "alt",
            "tour_slug",
            "destination_slug",
            "display_order",
        ]

    def get_image(self, obj):
        if obj.image:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url

    def get_caption(self, obj):
        lang = self.context.get("language", "es")
        return obj.caption_hi if lang == "hi" and obj.caption_hi else obj.caption_es

    def get_alt(self, obj):
        lang = self.context.get("language", "es")
        return obj.alt_hi if lang == "hi" and obj.alt_hi else obj.alt_es

    def get_tour_slug(self, obj):
        return obj.tour.slug if obj.tour else None

    def get_destination_slug(self, obj):
        return obj.destination.slug if obj.destination else None


class GalleryListView(generics.ListAPIView):
    serializer_class = GalleryImageSerializer
    pagination_class = None

    def get_queryset(self):
        qs = GalleryImage.objects.filter(is_active=True).select_related("tour", "destination")
        category = self.request.query_params.get("category")
        if category:
            qs = qs.filter(category=category)
        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["language"] = self.request.query_params.get("language", "es")
        return ctx
