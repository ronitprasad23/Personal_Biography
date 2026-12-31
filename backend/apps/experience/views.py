from drf_spectacular.utils import extend_schema
from rest_framework.generics import ListAPIView
from .models import Experience
from .serializers import ExperienceSerializer


@extend_schema(
    summary='List experience and internship records',
    description='Returns experience entries ordered newest first.',
)
class ExperienceListView(ListAPIView):
    serializer_class = ExperienceSerializer

    def get_queryset(self):
        return Experience.objects.all().order_by('-start_date', '-id')
