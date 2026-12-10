from rest_framework import generics, serializers
from apps.core.models import get_translation_with_fallback
from .models import Addon


class AddonSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    description = serializers.SerializerMethodField()
    image = serializers.SerializerMethodField()

    class Meta:
        model = Addon
        fields = [
            "id",
            "code",
            "category",
            "name",
            "description",
            "image",
            "price",
            "currency",
            "pricing_type",
            "duration",
            "is_available",
        ]

    def _tr(self, obj):
        lang = self.context.get("language", "es")
        return get_translation_with_fallback(obj.translations.all(), lang)

    def get_name(self, obj):
        tr = self._tr(obj)
        return tr.name if tr else obj.code

    def get_description(self, obj):
        tr = self._tr(obj)
        return tr.description if tr else ""

    def get_image(self, obj):
        if obj.image:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url


class AddonListView(generics.ListAPIView):
    serializer_class = AddonSerializer
    pagination_class = None

    def get_queryset(self):
        qs = Addon.objects.filter(is_active=True).prefetch_related("translations")
        category = self.request.query_params.get("category")
        if category:
            qs = qs.filter(category=category)
        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["language"] = self.request.query_params.get("language", "es")
        return ctx
