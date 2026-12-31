from rest_framework import serializers
from .models import Certificate


class CertificateSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = Certificate
        fields = [
            'id',
            'certificate_name',
            'certificate_type',
            'issuing_organization',
            'issue_date',
            'credential_id',
            'credential_url',
            'certificate_image',
            'file_url',
            'description',
            'created_at',
            'updated_at',
        ]
        read_only_fields = fields

    def get_file_url(self, obj) -> str | None:
        if not obj.certificate_image:
            return None
        request = self.context.get('request')
        url = obj.certificate_image.url
        return request.build_absolute_uri(url) if request else url
