from rest_framework import generics, serializers
from apps.core.models import PublishStatus
from .models import Testimonial


class TestimonialSerializer(serializers.ModelSerializer):
    tour_slug = serializers.SerializerMethodField()

    class Meta:
        model = Testimonial
        fields = [
            "id",
            "author_name",
            "author_country",
            "tour_slug",
            "language",
            "rating",
            "quote",
            "is_verified",
            "created_at",
        ]

    def get_tour_slug(self, obj):
        return obj.tour.slug if obj.tour else None


class TestimonialListView(generics.ListAPIView):
    serializer_class = TestimonialSerializer
    pagination_class = None

    def get_queryset(self):
        return Testimonial.objects.filter(
            status=PublishStatus.PUBLISHED,
            is_verified=True,
        ).select_related("tour")
