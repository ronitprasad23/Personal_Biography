from django.contrib import admin
from apps.common.admin_utils import render_image_preview
from .models import Profile


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'professional_title', 'email', 'image_preview', 'updated_at')
    search_fields = ('full_name', 'professional_title', 'email')
    readonly_fields = ('image_preview', 'created_at', 'updated_at')
    fieldsets = (
        ('Identity', {'fields': ('full_name', 'professional_title', 'tagline')}),
        ('About', {'fields': ('about_description',)}),
        ('Media & Contact', {'fields': ('profile_image', 'image_preview', 'email', 'resume_url')}),
        ('Metadata', {'fields': ('created_at', 'updated_at')}),
    )

    @admin.display(description='Image Preview')
    def image_preview(self, obj):
        return render_image_preview(obj.profile_image, width=72, height=72)
