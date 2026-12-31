from drf_spectacular.utils import extend_schema
from rest_framework.generics import ListAPIView
from .models import Education
from .serializers import EducationSerializer


@extend_schema(
    summary='List education qualifications',
    description='Returns education records ordered newest first.',
)
class EducationListView(ListAPIView):
    serializer_class = EducationSerializer

    def get_queryset(self):
        return Education.objects.all().order_by('-start_year', '-id')
