from django.contrib import admin
from django.utils.html import format_html
from apps.itineraries.models import ItineraryDay
from apps.addons.models import TourAddon
from .models import (
    Service,
    ServiceTranslation,
    Tour,
    TourDestination,
    TourHighlight,
    TourService,
    TourTranslation,
)


class TourTranslationInline(admin.StackedInline):
    model = TourTranslation
    extra = 0
    max_num = 3


class TourHighlightInline(admin.TabularInline):
    model = TourHighlight
    extra = 1


class TourDestinationInline(admin.TabularInline):
    model = TourDestination
    extra = 1


class TourServiceInline(admin.TabularInline):
    model = TourService
    extra = 1


class TourAddonInline(admin.TabularInline):
    model = TourAddon
    extra = 1


class ItineraryDayInline(admin.TabularInline):
    model = ItineraryDay
    extra = 0
    show_change_link = True


@admin.register(Tour)
class TourAdmin(admin.ModelAdmin):
    list_display = ("code", "__str__", "nights", "days", "category", "is_featured", "status", "image_preview")
    list_filter = ("status", "is_featured", "category", "is_deleted")
    search_fields = ("code", "slug", "translations__title")
    inlines = [
        TourTranslationInline,
        TourHighlightInline,
        TourDestinationInline,
        TourServiceInline,
        TourAddonInline,
        ItineraryDayInline,
    ]
    ordering = ("display_order", "nights")

    def image_preview(self, obj):
        url = obj.image_url
        if url:
            return format_html('<img src="{}" style="height:40px;border-radius:4px;" />', url)
        return "-"

    image_preview.short_description = "Image"


class ServiceTranslationInline(admin.TabularInline):
    model = ServiceTranslation
    extra = 0
    max_num = 3


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("code", "__str__", "default_type", "is_active")
    list_filter = ("default_type", "is_active")
    search_fields = ("code", "translations__name")
    inlines = [ServiceTranslationInline]
