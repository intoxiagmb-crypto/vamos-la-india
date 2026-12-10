from django.db import models
from apps.core.models import TimeStampedModel, validate_image_file
from apps.destinations.models import Destination
from apps.tours.models import Tour


class Gallery(TimeStampedModel):
    slug = models.SlugField(max_length=120, unique=True)
    category = models.CharField(max_length=64, default="general", db_index=True)
    title_es = models.CharField(max_length=200)
    title_hi = models.CharField(max_length=200)
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        db_table = "galleries"
        verbose_name_plural = "Galleries"

    def __str__(self):
        return self.title_es


class GalleryImage(TimeStampedModel):
    gallery = models.ForeignKey(
        Gallery,
        on_delete=models.CASCADE,
        related_name="images",
        null=True,
        blank=True,
    )
    tour = models.ForeignKey(
        Tour,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="gallery_images",
    )
    destination = models.ForeignKey(
        Destination,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="gallery_images",
    )
    category = models.CharField(max_length=64, default="destinations", db_index=True)
    image = models.ImageField(
        upload_to="gallery/",
        blank=True,
        null=True,
        validators=[validate_image_file],
    )
    image_url = models.URLField(max_length=500, blank=True)
    caption_es = models.CharField(max_length=255, blank=True)
    caption_hi = models.CharField(max_length=255, blank=True)
    alt_es = models.CharField(max_length=255)
    alt_hi = models.CharField(max_length=255)
    display_order = models.PositiveIntegerField(default=0, db_index=True)
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        db_table = "gallery_images"
        ordering = ["display_order", "-created_at"]

    def __str__(self):
        return self.alt_es
