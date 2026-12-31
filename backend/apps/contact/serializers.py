from rest_framework import serializers
from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    # Optional hidden honeypot field for basic bot spam protection.
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = ContactMessage
        fields = ['id', 'sender_name', 'sender_email', 'subject', 'message', 'website', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_sender_name(self, value):
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError('Name must be at least 2 characters long.')
        return cleaned

    def validate_subject(self, value):
        cleaned = value.strip()
        return cleaned or 'Portfolio Inquiry'

    def validate_message(self, value):
        cleaned = value.strip()
        if len(cleaned) < 10:
            raise serializers.ValidationError('Message must be at least 10 characters long.')
        return cleaned

    def validate(self, attrs):
        # Bots typically fill hidden honeypot fields; reject quietly with validation error.
        if attrs.pop('website', '').strip():
            raise serializers.ValidationError({'detail': 'Spam detected.'})
        return attrs
