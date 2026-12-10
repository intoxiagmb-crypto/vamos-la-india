from rest_framework import generics, serializers
from apps.core.models import get_translation_with_fallback
from .models import FAQ


class FAQSerializer(serializers.ModelSerializer):
    question = serializers.SerializerMethodField()
    answer = serializers.SerializerMethodField()
    tour_slug = serializers.SerializerMethodField()

    class Meta:
        model = FAQ
        fields = ["id", "question", "answer", "tour_slug", "display_order"]

    def _tr(self, obj):
        lang = self.context.get("language", "es")
        return get_translation_with_fallback(obj.translations.all(), lang)

    def get_question(self, obj):
        tr = self._tr(obj)
        return tr.question if tr else ""

    def get_answer(self, obj):
        tr = self._tr(obj)
        return tr.answer if tr else ""

    def get_tour_slug(self, obj):
        return obj.tour.slug if obj.tour else None


class FAQListView(generics.ListAPIView):
    serializer_class = FAQSerializer
    pagination_class = None

    def get_queryset(self):
        qs = FAQ.objects.filter(is_active=True).prefetch_related("translations", "tour")
        tour_slug = self.request.query_params.get("tour")
        if tour_slug:
            qs = qs.filter(tour__slug=tour_slug)
        else:
            qs = qs.filter(tour__isnull=True)
        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["language"] = self.request.query_params.get("language", "es")
        return ctx
