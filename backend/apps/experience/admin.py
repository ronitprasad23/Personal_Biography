from django.contrib import admin
from .models import Experience


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('job_title', 'company_name', 'employment_type', 'start_date', 'end_date', 'is_current')
    list_filter = ('employment_type', 'is_current')
    search_fields = ('job_title', 'company_name', 'description')
    ordering = ('-start_date', '-id')
    readonly_fields = ('created_at', 'updated_at')
