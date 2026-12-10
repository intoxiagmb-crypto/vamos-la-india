from django.contrib import admin
from .models import Addon, AddonTranslation, TourAddon


class AddonTranslationInline(admin.StackedInline):
    model = AddonTranslation
    extra = 0
    max_num = 3


@admin.register(Addon)
class AddonAdmin(admin.ModelAdmin):
    list_display = ("code", "__str__", "category", "price", "currency", "pricing_type", "is_available", "is_active")
    list_filter = ("category", "pricing_type", "is_available", "is_active")
    search_fields = ("code", "translations__name")
    inlines = [AddonTranslationInline]


@admin.register(TourAddon)
class TourAddonAdmin(admin.ModelAdmin):
    list_display = ("tour", "addon", "override_price", "is_recommended", "display_order")
    list_filter = ("tour", "is_recommended")
