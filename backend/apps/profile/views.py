from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Profile
from .serializers import ProfileSerializer


class ProfileDetailView(APIView):
    """Return the portfolio profile record (read-only public endpoint)."""

    @extend_schema(
        summary='Get portfolio profile',
        description='Returns personal profile information, title, tagline, About summary, image URL, email, and resume URL.',
        responses={200: ProfileSerializer},
    )
    def get(self, request):
        profile = Profile.objects.first()
        if not profile:
            return Response(
                {'detail': 'No profile record found. Add one in Django Admin.'},
                status=status.HTTP_404_NOT_FOUND,
            )
        serializer = ProfileSerializer(profile, context={'request': request})
        return Response(serializer.data)
