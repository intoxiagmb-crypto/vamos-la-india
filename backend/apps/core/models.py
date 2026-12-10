import os
from django.core.exceptions import ValidationError
from django.db import models


class LanguageChoices(models.TextChoices):
    SPANISH = "es", "Español"
    ENGLISH = "en", "English"
    HINDI = "hi", "हिन्दी"


class PublishStatus(models.TextChoices):
    DRAFT = "draft", "Borrador / Draft"
    PUBLISHED = "published", "Publicado / Published"


def validate_image_file(file):
    """Restrict uploaded images to safe formats and <= 5 MB."""
    max_size = 5 * 1024 * 1024
    if file.size > max_size:
        raise ValidationError("El tamaño máximo de imagen es 5 MB.")
    ext = os.path.splitext(file.name)[1].lower()
    allowed = {".jpg", ".jpeg", ".png", ".webp", ".avif"}
    if ext not in allowed:
        raise ValidationError(f"Formato no permitido ({ext}). Usa JPG, PNG, WebP o AVIF.")


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class SoftDeleteModel(TimeStampedModel):
    is_deleted = models.BooleanField(default=False, db_index=True)

    class Meta:
        abstract = True


def get_translation_with_fallback(translations_qs, language: str):
    """Return translation for requested language, falling back to Spanish ('es') or first available."""
    lang = language if language in ("es", "hi", "en") else "es"
    by_lang = {t.language: t for t in translations_qs}
    return by_lang.get(lang) or by_lang.get("es") or (next(iter(by_lang.values())) if by_lang else None)
