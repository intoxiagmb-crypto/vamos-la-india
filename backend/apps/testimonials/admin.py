from django.contrib import admin
from .models import Testimonial


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("author_name", "author_country", "tour", "language", "rating", "is_verified", "status")
    list_filter = ("status", "is_verified", "language")
    search_fields = ("author_name", "quote")
