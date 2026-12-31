from drf_spectacular.utils import extend_schema
from rest_framework.generics import ListAPIView
from .models import SocialLink
from .serializers import SocialLinkSerializer


@extend_schema(
    summary='List social profile links',
    description='Returns visible social links (LinkedIn, GitHub, etc.) ordered by display_order.',
)
class SocialLinkListView(ListAPIView):
    serializer_class = SocialLinkSerializer

    def get_queryset(self):
        return SocialLink.objects.filter(is_visible=True).order_by('display_order', 'platform_name')
