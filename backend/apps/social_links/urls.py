from django.urls import path
from .views import SocialLinkListView

urlpatterns = [
    path('', SocialLinkListView.as_view(), name='social-link-list'),
]
