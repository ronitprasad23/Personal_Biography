from rest_framework import serializers
from .models import Education


class EducationSerializer(serializers.ModelSerializer):
    period = serializers.SerializerMethodField()

    class Meta:
        model = Education
        fields = [
            'id',
            'degree',
            'specialization',
            'university',
            'start_year',
            'end_year',
            'period',
            'cgpa',
            'description',
            'created_at',
            'updated_at',
        ]
        read_only_fields = fields

    def get_period(self, obj) -> str:
        if obj.start_year and obj.end_year:
            return f'{obj.start_year}–{obj.end_year}'
        if obj.start_year:
            return f'{obj.start_year}–Present'
        return ''
