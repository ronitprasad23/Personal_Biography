from rest_framework import serializers
from .models import Profile


class ProfileSerializer(serializers.ModelSerializer):
    profile_image_url = serializers.SerializerMethodField()

    class Meta:
        model = Profile
        fields = [
            'id',
            'full_name',
            'professional_title',
            'tagline',
            'about_description',
            'profile_image',
            'profile_image_url',
            'email',
            'resume_url',
            'created_at',
            'updated_at',
        ]
        read_only_fields = fields

    def get_profile_image_url(self, obj) -> str | None:
        if not obj.profile_image:
            return None
        request = self.context.get('request')
        url = obj.profile_image.url
        return request.build_absolute_uri(url) if request else url
