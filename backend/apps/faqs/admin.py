from django.contrib import admin
from .models import FAQ, FAQTranslation


class FAQTranslationInline(admin.StackedInline):
    model = FAQTranslation
    extra = 0
    max_num = 3


@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ("__str__", "tour", "display_order", "is_active")
    list_filter = ("is_active", "tour")
    inlines = [FAQTranslationInline]
    ordering = ("display_order",)
