from django.contrib import admin
from apps.common.admin_utils import render_image_preview
from .models import Certificate


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = (
        'certificate_name',
        'certificate_type',
        'issuing_organization',
        'issue_date',
        'file_preview',
    )
    list_filter = ('certificate_type',)
    search_fields = ('certificate_name', 'issuing_organization', 'credential_id', 'description')
    ordering = ('-issue_date', '-created_at')
    readonly_fields = ('file_preview', 'created_at', 'updated_at')
    fieldsets = (
        ('Credential Details', {'fields': ('certificate_name', 'certificate_type', 'issuing_organization', 'issue_date', 'credential_id', 'credential_url')}),
        ('Certificate File / Preview', {'fields': ('certificate_image', 'file_preview', 'description')}),
        ('Metadata', {'fields': ('created_at', 'updated_at')}),
    )

    @admin.display(description='Preview')
    def file_preview(self, obj):
        return render_image_preview(obj.certificate_image)
