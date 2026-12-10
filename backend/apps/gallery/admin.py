from django.contrib import admin
from django.utils.html import format_html
from .models import Gallery, GalleryImage


@admin.register(Gallery)
class GalleryAdmin(admin.ModelAdmin):
    list_display = ("title_es", "slug", "category", "is_active")
    list_filter = ("category", "is_active")


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ("alt_es", "category", "tour", "destination", "display_order", "is_active", "preview")
    list_filter = ("category", "is_active")
    search_fields = ("alt_es", "alt_hi", "caption_es")
    ordering = ("display_order",)

    def preview(self, obj):
        url = obj.image.url if obj.image else obj.image_url
        if url:
            return format_html('<img src="{}" style="height:40px;border-radius:4px;" />', url)
        return "-"
