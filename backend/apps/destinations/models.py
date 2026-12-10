from django.db import models
from apps.core.models import (
    LanguageChoices,
    PublishStatus,
    SoftDeleteModel,
    TimeStampedModel,
    validate_image_file,
)


class Destination(SoftDeleteModel):
    slug = models.SlugField(max_length=120, unique=True)
    country = models.CharField(max_length=80, default="India", db_index=True)
    hero_image = models.ImageField(
        upload_to="destinations/",
        blank=True,
        null=True,
        validators=[validate_image_file],
    )
    hero_image_url = models.URLField(
        max_length=500,
        blank=True,
        help_text="Fallback or external curated image URL when no file is uploaded.",
    )
    map_url = models.URLField(max_length=500, blank=True)
    is_featured = models.BooleanField(default=False, db_index=True)
    status = models.CharField(
        max_length=20,
        choices=PublishStatus.choices,
        default=PublishStatus.PUBLISHED,
        db_index=True,
    )
    display_order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        db_table = "destinations"
        ordering = ["display_order", "slug"]

    def __str__(self):
        es = self.translations.filter(language="es").first()
        return es.name if es else self.slug

    @property
    def image_url(self):
        if self.hero_image:
            return self.hero_image.url
        return self.hero_image_url


class DestinationTranslation(TimeStampedModel):
    destination = models.ForeignKey(
        Destination,
        on_delete=models.CASCADE,
        related_name="translations",
    )
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    name = models.CharField(max_length=120)
    tagline = models.CharField(max_length=255, blank=True)
    description = models.TextField()
    history = models.TextField(blank=True)
    attractions_summary = models.TextField(blank=True)

    class Meta:
        db_table = "destination_translations"
        unique_together = ("destination", "language")

    def __str__(self):
        return f"{self.name} ({self.language})"
