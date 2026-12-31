from django.contrib import admin
from .models import SocialLink


@admin.register(SocialLink)
class SocialLinkAdmin(admin.ModelAdmin):
    list_display = ('platform_name', 'profile_url', 'display_order', 'is_visible')
    list_filter = ('is_visible',)
    search_fields = ('platform_name', 'profile_url')
    ordering = ('display_order', 'platform_name')
    list_editable = ('display_order', 'is_visible')
