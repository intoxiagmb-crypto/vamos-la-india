import os
from django.conf import settings
from django.db import models
from apps.core.models import LanguageChoices, TimeStampedModel, validate_image_file
from apps.tours.models import Tour


def _default_wa_country():
    return os.environ.get("WHATSAPP_COUNTRY_CODE", "91")


def _default_wa_number():
    return os.environ.get("WHATSAPP_NUMBER", "")


def _default_email():
    return os.environ.get("AGENCY_EMAIL", "")


def _default_ga_id():
    return os.environ.get("GOOGLE_ANALYTICS_ID", "")


class WebsiteSettings(TimeStampedModel):
    brand_name = models.CharField(max_length=120, default="Vamos a La India")
    logo = models.ImageField(upload_to="brand/", blank=True, null=True, validators=[validate_image_file])
    favicon = models.ImageField(upload_to="brand/", blank=True, null=True, validators=[validate_image_file])
    whatsapp_country_code = models.CharField(
        max_length=8,
        default=_default_wa_country,
    )
    whatsapp_number = models.CharField(
        max_length=32,
        blank=True,
        default=_default_wa_number,
        help_text="International format without spaces or + (e.g. 9198XXXXXXXX).",
    )
    email = models.EmailField(
        blank=True,
        default=_default_email,
    )
    office_address = models.CharField(
        max_length=300,
        blank=True,
        help_text="Only populate with verified physical address.",
    )
    default_language = models.CharField(
        max_length=5,
        choices=LanguageChoices.choices,
        default=LanguageChoices.SPANISH,
    )
    whatsapp_template_es = models.TextField(
        default=(
            "Hola, estoy interesado en este paquete de viaje.\n\n"
            "Paquete: [TOUR_NAME]\n"
            "Duración: [DURATION]\n"
            "Fecha de viaje: [TRAVEL_DATE]\n"
            "Número de viajeros: [TRAVELERS]\n"
            "Experiencias adicionales: [SELECTED_ADDONS]\n\n"
            "Me gustaría recibir más información y un presupuesto personalizado.\n\n"
            "Gracias."
        )
    )
    whatsapp_template_hi = models.TextField(
        default=(
            "नमस्ते, मुझे इस ट्रैवल पैकेज में रुचि है।\n\n"
            "पैकेज: [TOUR_NAME]\n"
            "अवधि: [DURATION]\n"
            "यात्रा की तारीख: [TRAVEL_DATE]\n"
            "यात्रियों की संख्या: [TRAVELERS]\n"
            "अतिरिक्त अनुभव: [SELECTED_ADDONS]\n\n"
            "कृपया मुझे अधिक जानकारी और कस्टम कोटेशन भेजें।\n\n"
            "धन्यवाद।"
        )
    )
    whatsapp_template_en = models.TextField(
        default=(
            "Hello, I am interested in this travel package.\n\n"
            "Package: [TOUR_NAME]\n"
            "Duration: [DURATION]\n"
            "Travel Date: [TRAVEL_DATE]\n"
            "Travelers: [TRAVELERS]\n"
            "Additional Experiences: [SELECTED_ADDONS]\n\n"
            "I would like to receive more information and a customized quote.\n\n"
            "Thank you."
        )
    )
    general_message_es = models.TextField(
        default="Hola, me gustaría recibir información sobre sus viajes culturales por India y Nepal."
    )
    general_message_hi = models.TextField(
        default="नमस्ते, मुझे भारत और नेपाल की सांस्कृतिक यात्राओं के बारे में जानकारी चाहिए।"
    )
    general_message_en = models.TextField(
        default="Hello, I would like to receive information about your cultural tours in India and Nepal."
    )
    google_analytics_id = models.CharField(
        max_length=40,
        blank=True,
        default=_default_ga_id,
    )
    instagram_url = models.URLField(blank=True)
    facebook_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)

    class Meta:
        db_table = "website_settings"
        verbose_name = "Website Settings"
        verbose_name_plural = "Website Settings"

    def __str__(self):
        return self.brand_name


class SEOMetadata(TimeStampedModel):
    page_key = models.CharField(max_length=120, db_index=True)
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    meta_title = models.CharField(max_length=200)
    meta_description = models.CharField(max_length=320)
    og_title = models.CharField(max_length=200, blank=True)
    og_description = models.CharField(max_length=320, blank=True)
    og_image_url = models.URLField(max_length=500, blank=True)
    canonical_path = models.CharField(max_length=255, blank=True)

    class Meta:
        db_table = "seo_metadata"
        unique_together = ("page_key", "language")
        verbose_name = "SEO Metadata"
        verbose_name_plural = "SEO Metadata"

    def __str__(self):
        return f"{self.page_key} ({self.language})"


class AdminActivityLog(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    action = models.CharField(max_length=64)
    model_name = models.CharField(max_length=120)
    object_id = models.CharField(max_length=64, blank=True)
    summary = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "admin_activity_logs"
        ordering = ["-created_at"]


class WhatsAppClickLog(models.Model):
    """Privacy-conscious aggregate click counter (no PII stored)."""

    tour = models.ForeignKey(Tour, on_delete=models.SET_NULL, null=True, blank=True)
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, default="es")
    source_page = models.CharField(max_length=120, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "whatsapp_click_logs"
        ordering = ["-created_at"]
