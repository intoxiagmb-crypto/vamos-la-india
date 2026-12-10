from django.db import models
from apps.core.models import LanguageChoices, TimeStampedModel
from apps.tours.models import Tour


class FAQ(TimeStampedModel):
    tour = models.ForeignKey(
        Tour,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="faqs",
    )
    display_order = models.PositiveSmallIntegerField(default=1, db_index=True)
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        db_table = "faqs"
        ordering = ["display_order"]
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"

    def __str__(self):
        es = self.translations.filter(language="es").first()
        return es.question if es else f"FAQ #{self.pk}"


class FAQTranslation(TimeStampedModel):
    faq = models.ForeignKey(FAQ, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    question = models.CharField(max_length=300)
    answer = models.TextField()

    class Meta:
        db_table = "faq_translations"
        unique_together = ("faq", "language")
