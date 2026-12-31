from rest_framework import serializers
from .models import Experience


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = [
            'id',
            'company_name',
            'job_title',
            'employment_type',
            'start_date',
            'end_date',
            'description',
            'is_current',
            'created_at',
            'updated_at',
        ]
        read_only_fields = fields
