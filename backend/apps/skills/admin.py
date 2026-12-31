from django.contrib import admin
from .models import Skill


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ('skill_name', 'category', 'proficiency_level', 'display_order', 'is_visible')
    list_filter = ('category', 'proficiency_level', 'is_visible')
    search_fields = ('skill_name', 'category')
    ordering = ('category', 'display_order', 'skill_name')
    list_editable = ('display_order', 'is_visible')
    readonly_fields = ('created_at', 'updated_at')
