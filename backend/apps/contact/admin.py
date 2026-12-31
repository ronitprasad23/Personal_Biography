from django.contrib import admin
from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('sender_name', 'sender_email', 'subject', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('sender_name', 'sender_email', 'subject', 'message')
    ordering = ('-created_at',)
    list_editable = ('status',)
    readonly_fields = ('sender_name', 'sender_email', 'subject', 'message', 'created_at', 'updated_at')
    fieldsets = (
        ('Message Details', {'fields': ('sender_name', 'sender_email', 'subject', 'message')}),
        ('Admin Tracking', {'fields': ('status', 'created_at', 'updated_at')}),
    )

    def has_add_permission(self, request):
        return False
