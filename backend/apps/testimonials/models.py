from django.db import models
from apps.core.models import LanguageChoices, PublishStatus, TimeStampedModel
from apps.tours.models import Tour


class Testimonial(TimeStampedModel):
    """Verified customer reviews entered manually by administrators."""

    author_name = models.CharField(max_length=120)
    author_country = models.CharField(max_length=80, blank=True)
    tour = models.ForeignKey(
        Tour,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="testimonials",
    )
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, default="es")
    rating = models.PositiveSmallIntegerField(default=5)
    quote = models.TextField()
    is_verified = models.BooleanField(default=True)
    status = models.CharField(
        max_length=20,
        choices=PublishStatus.choices,
        default=PublishStatus.DRAFT,
        db_index=True,
    )

    class Meta:
        db_table = "testimonials"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.author_name} ({self.get_status_display()})"
