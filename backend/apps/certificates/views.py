from django.db.models import F
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework.generics import ListAPIView
from .models import Certificate
from .serializers import CertificateSerializer


@extend_schema(
    summary='List certificates and achievements',
    description='Supports optional case-insensitive filtering by `type` (e.g. Certification, Achievement).',
    parameters=[
        OpenApiParameter(name='type', description='Filter by certificate_type.', required=False, type=str),
    ],
)
class CertificateListView(ListAPIView):
    serializer_class = CertificateSerializer

    def get_queryset(self):
        queryset = Certificate.objects.all()
        cert_type = self.request.query_params.get('type')
        if cert_type:
            queryset = queryset.filter(certificate_type__iexact=cert_type.strip())
        return queryset.order_by(F('issue_date').desc(nulls_last=True), '-created_at')
