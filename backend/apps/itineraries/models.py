from django.db import models
from apps.core.models import (
    LanguageChoices,
    SoftDeleteModel,
    TimeStampedModel,
    validate_image_file,
)
from apps.destinations.models import Destination
from apps.tours.models import Tour


class ItineraryDay(SoftDeleteModel):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="itinerary_days")
    day_number = models.PositiveSmallIntegerField()
    start_destination = models.ForeignKey(
        Destination,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="itinerary_starts",
    )
    end_destination = models.ForeignKey(
        Destination,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="itinerary_ends",
    )
    image = models.ImageField(
        upload_to="itineraries/",
        blank=True,
        null=True,
        validators=[validate_image_file],
    )
    image_url = models.URLField(max_length=500, blank=True)
    meals = models.CharField(max_length=120, blank=True)

    class Meta:
        db_table = "itineraries"
        unique_together = ("tour", "day_number")
        ordering = ["tour", "day_number"]

    def __str__(self):
        return f"{self.tour.code} — Día {self.day_number:02d}"


class ItineraryDayTranslation(TimeStampedModel):
    itinerary = models.ForeignKey(
        ItineraryDay,
        on_delete=models.CASCADE,
        related_name="translations",
    )
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    title = models.CharField(max_length=200)
    description = models.TextField()
    activities = models.TextField(blank=True)
    transportation = models.CharField(max_length=200, blank=True)
    accommodation = models.CharField(max_length=200, blank=True)

    class Meta:
        db_table = "itinerary_translations"
        unique_together = ("itinerary", "language")

    def __str__(self):
        return f"{self.itinerary} ({self.language})"
