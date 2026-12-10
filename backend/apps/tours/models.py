from django.db import models
from apps.core.models import (
    LanguageChoices,
    PublishStatus,
    SoftDeleteModel,
    TimeStampedModel,
    validate_image_file,
)
from apps.destinations.models import Destination


class Tour(SoftDeleteModel):
    class Category(models.TextChoices):
        CULTURAL = "cultural", "Cultural & Heritage"
        SPIRITUAL = "spiritual", "Spiritual & Mystical"
        DESERT = "desert", "Desert & Royal Palaces"
        HIMALAYA = "himalaya", "India & Nepal"

    code = models.CharField(max_length=32, unique=True)
    slug = models.SlugField(max_length=140, unique=True)
    slug_hi = models.SlugField(max_length=140, blank=True, db_index=True)
    nights = models.PositiveSmallIntegerField()
    days = models.PositiveSmallIntegerField()
    category = models.CharField(
        max_length=32,
        choices=Category.choices,
        default=Category.CULTURAL,
        db_index=True,
    )
    hero_image = models.ImageField(
        upload_to="tours/",
        blank=True,
        null=True,
        validators=[validate_image_file],
    )
    hero_image_url = models.URLField(max_length=500, blank=True)
    is_featured = models.BooleanField(default=False, db_index=True)
    status = models.CharField(
        max_length=20,
        choices=PublishStatus.choices,
        default=PublishStatus.PUBLISHED,
        db_index=True,
    )
    display_order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        db_table = "tours"
        ordering = ["display_order", "nights"]

    def __str__(self):
        es = self.translations.filter(language="es").first()
        return f"{self.code} — {es.title if es else self.slug}"

    @property
    def image_url(self):
        if self.hero_image:
            return self.hero_image.url
        return self.hero_image_url


class TourTranslation(TimeStampedModel):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=255, blank=True)
    duration_label = models.CharField(max_length=80)
    destinations_summary = models.CharField(max_length=300)
    short_description = models.TextField()
    full_description = models.TextField()
    transport_info = models.TextField(blank=True)
    accommodation_info = models.TextField(blank=True)
    content_notes = models.TextField(
        blank=True,
        help_text="Internal editorial notes or source document discrepancies.",
    )

    class Meta:
        db_table = "tour_translations"
        unique_together = ("tour", "language")

    def __str__(self):
        return f"{self.title} ({self.language})"


class TourDestination(TimeStampedModel):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="destination_links")
    destination = models.ForeignKey(
        Destination,
        on_delete=models.CASCADE,
        related_name="tour_links",
    )
    visit_order = models.PositiveSmallIntegerField(default=1)
    is_overnight = models.BooleanField(default=True)

    class Meta:
        db_table = "tour_destinations"
        unique_together = ("tour", "destination")
        ordering = ["visit_order"]


class TourHighlight(TimeStampedModel):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="highlights")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    text = models.CharField(max_length=300)
    display_order = models.PositiveSmallIntegerField(default=1)

    class Meta:
        db_table = "tour_highlights"
        ordering = ["language", "display_order"]


class Service(TimeStampedModel):
    class DefaultType(models.TextChoices):
        INCLUDED = "included", "Incluido"
        EXCLUDED = "excluded", "No Incluido"

    code = models.CharField(max_length=64, unique=True)
    default_type = models.CharField(
        max_length=16,
        choices=DefaultType.choices,
        default=DefaultType.INCLUDED,
    )
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        db_table = "services"
        ordering = ["code"]

    def __str__(self):
        es = self.translations.filter(language="es").first()
        return es.name if es else self.code


class ServiceTranslation(TimeStampedModel):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)

    class Meta:
        db_table = "service_translations"
        unique_together = ("service", "language")


class TourService(TimeStampedModel):
    class ServiceType(models.TextChoices):
        INCLUDED = "included", "Incluido"
        EXCLUDED = "excluded", "No Incluido"

    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="service_links")
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name="tour_links")
    service_type = models.CharField(max_length=16, choices=ServiceType.choices, db_index=True)
    display_order = models.PositiveSmallIntegerField(default=1)

    class Meta:
        db_table = "tour_services"
        unique_together = ("tour", "service")
        ordering = ["service_type", "display_order"]
