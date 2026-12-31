from rest_framework import serializers
from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    # Aliases keep the existing React ProjectCard & modal components compatible without UI changes.
    title = serializers.CharField(source='project_title', read_only=True)
    type = serializers.SerializerMethodField()
    image_url = serializers.SerializerMethodField()
    tags = serializers.SerializerMethodField()
    githubUrl = serializers.CharField(source='github_url', read_only=True, allow_null=True)
    liveDemoUrl = serializers.CharField(source='live_url', read_only=True, allow_null=True)

    class Meta:
        model = Project
        fields = [
            'id',
            'project_title',
            'title',
            'category',
            'type',
            'description',
            'technologies',
            'tags',
            'project_image',
            'image_url',
            'github_url',
            'githubUrl',
            'live_url',
            'liveDemoUrl',
            'display_order',
            'is_featured',
            'is_visible',
            'created_at',
            'updated_at',
        ]
        read_only_fields = fields

    def get_type(self, obj) -> str:
        return 'business-analysis' if 'business' in (obj.category or '').lower() else 'data-analytics'

    def get_tags(self, obj) -> list[str]:
        return obj.technologies or []

    def get_image_url(self, obj) -> str | None:
        if not obj.project_image:
            return None
        request = self.context.get('request')
        url = obj.project_image.url
        return request.build_absolute_uri(url) if request else url


class ProjectUploadSerializer(serializers.ModelSerializer):
    """Serializer supporting multipart/form-data image uploads and optional URLs."""

    class Meta:
        model = Project
        fields = [
            'id',
            'project_title',
            'category',
            'description',
            'technologies',
            'project_image',
            'github_url',
            'live_url',
            'display_order',
            'is_featured',
            'is_visible',
        ]
        extra_kwargs = {
            'github_url': {'required': False, 'allow_blank': True, 'allow_null': True},
            'live_url': {'required': False, 'allow_blank': True, 'allow_null': True},
            'technologies': {'required': False},
            'description': {'required': False, 'allow_blank': True, 'allow_null': True},
        }
