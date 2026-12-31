from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework.generics import ListAPIView
from .models import Skill
from .serializers import SkillSerializer


@extend_schema(
    summary='List portfolio tools and core skills',
    description='Supports filtering by `category` and `ordering`.',
    parameters=[
        OpenApiParameter(name='category', description='Case-insensitive category match.', required=False, type=str),
        OpenApiParameter(name='ordering', description='Allowed: display_order, skill_name, category.', required=False, type=str),
    ],
)
class SkillListView(ListAPIView):
    serializer_class = SkillSerializer
    ALLOWED_ORDERING = {'display_order', '-display_order', 'skill_name', '-skill_name', 'category', '-category'}

    def get_queryset(self):
        queryset = Skill.objects.filter(is_visible=True)
        category = self.request.query_params.get('category')
        ordering = self.request.query_params.get('ordering')

        if category:
            queryset = queryset.filter(category__iexact=category.strip())
        if ordering in self.ALLOWED_ORDERING:
            return queryset.order_by(ordering, 'skill_name')
        return queryset.order_by('category', 'display_order', 'skill_name')
