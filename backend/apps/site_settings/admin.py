from django.contrib import admin
from .models import AdminActivityLog, SEOMetadata, WebsiteSettings, WhatsAppClickLog

admin.site.site_header = "Vamos a La India — CMS"
admin.site.site_title = "Vamos a La India Admin"
admin.site.index_title = "Gestión de Contenidos Turísticos"


@admin.register(WebsiteSettings)
class WebsiteSettingsAdmin(admin.ModelAdmin):
    list_display = ("brand_name", "whatsapp_country_code", "whatsapp_number", "email", "default_language")


@admin.register(SEOMetadata)
class SEOMetadataAdmin(admin.ModelAdmin):
    list_display = ("page_key", "language", "meta_title", "canonical_path")
    list_filter = ("language",)
    search_fields = ("page_key", "meta_title")


@admin.register(AdminActivityLog)
class AdminActivityLogAdmin(admin.ModelAdmin):
    list_display = ("created_at", "user", "action", "model_name", "object_id")
    list_filter = ("action", "model_name")
    readonly_fields = ("user", "action", "model_name", "object_id", "summary", "created_at")


@admin.register(WhatsAppClickLog)
class WhatsAppClickLogAdmin(admin.ModelAdmin):
    list_display = ("created_at", "tour", "language", "source_page")
    list_filter = ("language", "source_page")
    readonly_fields = ("tour", "language", "source_page", "created_at")
