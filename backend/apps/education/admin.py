from django.contrib import admin
from .models import Education


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ('degree', 'specialization', 'university', 'start_year', 'end_year', 'cgpa')
    search_fields = ('degree', 'specialization', 'university')
    ordering = ('-start_year', '-id')
    readonly_fields = ('created_at', 'updated_at')
    fieldsets = (
        ('Qualification', {'fields': ('degree', 'specialization', 'university', 'start_year', 'end_year', 'cgpa')}),
        ('Details', {'fields': ('description',)}),
        ('Metadata', {'fields': ('created_at', 'updated_at')}),
    )
