from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework.generics import ListAPIView, RetrieveAPIView
from .models import Project
from .serializers import ProjectSerializer


@extend_schema(
    summary='List portfolio projects and BA case studies',
    description=(
        'Public read-only endpoint supporting filtering by `category`, '
        '`featured=true`, and `ordering`.'
    ),
    parameters=[
        OpenApiParameter(name='category', description='Case-insensitive category match.', required=False, type=str),
        OpenApiParameter(name='featured', description='Set "true" to return featured projects only.', required=False, type=str),
        OpenApiParameter(name='ordering', description='Allowed: display_order, created_at, project_title.', required=False, type=str),
    ],
)
class ProjectListView(ListAPIView):
    serializer_class = ProjectSerializer
    ALLOWED_ORDERING = {'display_order', '-display_order', 'created_at', '-created_at', 'project_title', '-project_title'}

    def get_queryset(self):
        queryset = Project.objects.filter(is_visible=True)
        category = self.request.query_params.get('category')
        featured = self.request.query_params.get('featured')
        ordering = self.request.query_params.get('ordering')

        if category:
            queryset = queryset.filter(category__iexact=category.strip())
        if featured and featured.lower() == 'true':
            queryset = queryset.filter(is_featured=True)
        if ordering in self.ALLOWED_ORDERING:
            return queryset.order_by(ordering)
        return queryset.order_by('display_order', '-is_featured', '-created_at')


@extend_schema(
    summary='Retrieve single project detail',
    description='Returns full details and absolute media image URL for a single visible project.',
)
class ProjectDetailView(RetrieveAPIView):
    serializer_class = ProjectSerializer

    def get_queryset(self):
        return Project.objects.filter(is_visible=True)
