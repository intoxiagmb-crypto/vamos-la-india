from django.core.exceptions import ValidationError
from django.db import models
from apps.core.models import LanguageChoices, TimeStampedModel, validate_image_file
from apps.tours.models import Service, Tour, TourService


class Addon(TimeStampedModel):
    class Category(models.TextChoices):
        HOTEL_UPGRADE = "hotel_upgrade", "Hotel Upgrade"
        PRIVATE_TRANSPORT = "private_transport", "Private Transportation"
        PHOTOGRAPHY = "photography", "Photography Experience"
        PRIVATE_BOAT = "private_boat", "Private Boat Ride"
        PRIVATE_GUIDE = "private_guide", "Private Guide"
        CULTURAL = "cultural", "Cultural Activities"
        COOKING = "cooking", "Cooking Experiences"
        SIGHTSEEING = "sightseeing", "Additional Sightseeing"
        DESERT = "desert", "Desert Experiences"
        OTHER = "other", "Other Custom Experiences"

    class PricingType(models.TextChoices):
        PER_PERSON = "per_person", "Per Person"
        PER_BOOKING = "per_booking", "Per Booking"
        PER_NIGHT = "per_night", "Per Night"
        PER_DAY = "per_day", "Per Day"
        PER_UNIT = "per_unit", "Per Unit"
        FIXED = "fixed", "Fixed Price"

    code = models.CharField(max_length=64, unique=True)
    category = models.CharField(max_length=32, choices=Category.choices, db_index=True)
    image = models.ImageField(
        upload_to="addons/",
        blank=True,
        null=True,
        validators=[validate_image_file],
    )
    image_url = models.URLField(max_length=500, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    currency = models.CharField(max_length=8, default="USD")
    pricing_type = models.CharField(
        max_length=20,
        choices=PricingType.choices,
        default=PricingType.PER_PERSON,
    )
    duration = models.CharField(max_length=80, blank=True)
    is_available = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True, db_index=True)
    related_service = models.ForeignKey(
        Service,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="addons",
        help_text="If set, prevents assigning this add-on to any tour where this service is already included.",
    )

    class Meta:
        db_table = "addons"
        ordering = ["category", "code"]

    def __str__(self):
        es = self.translations.filter(language="es").first()
        return es.name if es else self.code


class AddonTranslation(TimeStampedModel):
    addon = models.ForeignKey(Addon, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    name = models.CharField(max_length=200)
    description = models.TextField()

    class Meta:
        db_table = "addon_translations"
        unique_together = ("addon", "language")


class TourAddon(TimeStampedModel):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="addon_links")
    addon = models.ForeignKey(Addon, on_delete=models.CASCADE, related_name="tour_links")
    override_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    is_recommended = models.BooleanField(default=False)
    display_order = models.PositiveSmallIntegerField(default=1)

    class Meta:
        db_table = "tour_addons"
        unique_together = ("tour", "addon")
        ordering = ["display_order"]

    def clean(self):
        if self.addon_id and self.tour_id and self.addon.related_service_id:
            already_included = TourService.objects.filter(
                tour_id=self.tour_id,
                service_id=self.addon.related_service_id,
                service_type=TourService.ServiceType.INCLUDED,
            ).exists()
            if already_included:
                raise ValidationError(
                    f"El servicio '{self.addon.related_service}' ya está incluido en '{self.tour}'. "
                    "No se puede ofrecer como extra de pago."
                )

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
