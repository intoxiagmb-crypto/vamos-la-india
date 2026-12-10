from django.contrib import admin
from .models import ItineraryDay, ItineraryDayTranslation


class ItineraryDayTranslationInline(admin.StackedInline):
    model = ItineraryDayTranslation
    extra = 0
    max_num = 3


@admin.register(ItineraryDay)
class ItineraryDayAdmin(admin.ModelAdmin):
    list_display = ("tour", "day_number", "start_destination", "end_destination", "meals", "is_deleted")
    list_filter = ("tour", "is_deleted")
    search_fields = ("tour__code", "translations__title")
    inlines = [ItineraryDayTranslationInline]
    ordering = ("tour", "day_number")
