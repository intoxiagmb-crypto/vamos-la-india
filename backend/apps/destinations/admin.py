from django.contrib import admin
from django.utils.html import format_html
from .models import Destination, DestinationTranslation


class DestinationTranslationInline(admin.StackedInline):
    model = DestinationTranslation
    extra = 0
    max_num = 3


@admin.register(Destination)
class DestinationAdmin(admin.ModelAdmin):
    list_display = ("__str__", "slug", "country", "is_featured", "status", "display_order", "image_preview")
    list_filter = ("status", "is_featured", "country", "is_deleted")
    search_fields = ("slug", "translations__name")
    prepopulated_fields = {"slug": ("country",)}
    inlines = [DestinationTranslationInline]
    ordering = ("display_order",)

    def image_preview(self, obj):
        url = obj.image_url
        if url:
            return format_html('<img src="{}" style="height:40px;border-radius:4px;" />', url)
        return "-"

    image_preview.short_description = "Preview"
