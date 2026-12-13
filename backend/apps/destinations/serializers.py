from apps.core.translation_availability import destination_locales
from rest_framework import serializers
from apps.core.models import get_translation_with_fallback
from .models import Destination


class DestinationSerializer(serializers.ModelSerializer):
    available_locales = serializers.SerializerMethodField()

    def get_available_locales(self, obj):
        return destination_locales(obj)

    name = serializers.SerializerMethodField()
    tagline = serializers.SerializerMethodField()
    description = serializers.SerializerMethodField()
    history = serializers.SerializerMethodField()
    attractions_summary = serializers.SerializerMethodField()
    image = serializers.SerializerMethodField()
    tours_count = serializers.SerializerMethodField()

    class Meta:
        model = Destination
        fields = [
            "available_locales",
            "id",
            "slug",
            "country",
            "image",
            "map_url",
            "is_featured",
            "display_order",
            "name",
            "tagline",
            "description",
            "history",
            "attractions_summary",
            "tours_count",
        ]

    def _tr(self, obj):
        lang = self.context.get("language", "es")
        return get_translation_with_fallback(obj.translations.all(), lang)

    def get_name(self, obj):
        tr = self._tr(obj)
        return tr.name if tr else obj.slug

    def get_tagline(self, obj):
        tr = self._tr(obj)
        return tr.tagline if tr else ""

    def get_description(self, obj):
        tr = self._tr(obj)
        return tr.description if tr else ""

    def get_history(self, obj):
        tr = self._tr(obj)
        return tr.history if tr else ""

    def get_attractions_summary(self, obj):
        tr = self._tr(obj)
        return tr.attractions_summary if tr else ""

    def get_image(self, obj):
        if obj.hero_image:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.hero_image.url) if request else obj.hero_image.url
        return obj.hero_image_url

    def get_tours_count(self, obj):
        return obj.tour_links.filter(tour__status="published", tour__is_deleted=False).count()
