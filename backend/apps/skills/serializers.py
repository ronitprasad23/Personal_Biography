from rest_framework import serializers
from .models import Skill


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = [
            'id',
            'skill_name',
            'category',
            'proficiency_level',
            'display_order',
            'created_at',
            'updated_at',
        ]
        read_only_fields = fields
