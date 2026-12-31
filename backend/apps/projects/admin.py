from django.contrib import admin
from apps.common.admin_utils import render_image_preview
from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = (
        'project_title',
        'category',
        'image_preview',
        'display_order',
        'is_featured',
        'is_visible',
    )
    list_filter = ('category', 'is_featured', 'is_visible')
    search_fields = ('project_title', 'category', 'description')
    ordering = ('display_order', '-is_featured', '-created_at')
    list_editable = ('display_order', 'is_featured', 'is_visible')
    readonly_fields = ('image_preview', 'created_at', 'updated_at')
    fieldsets = (
        ('Basic Information', {'fields': ('project_title', 'category', 'description', 'technologies')}),
        ('Project Image (Upload from Laptop)', {'fields': ('project_image', 'image_preview')}),
        ('Optional Links', {'fields': ('github_url', 'live_url')}),
        ('Display Settings', {'fields': ('display_order', 'is_featured', 'is_visible', 'created_at', 'updated_at')}),
    )

    @admin.display(description='Thumbnail')
    def image_preview(self, obj):
        return render_image_preview(obj.project_image)
