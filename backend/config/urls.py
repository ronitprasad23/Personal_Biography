from django.conf import settings
from django.contrib import admin
from django.urls import include, path, re_path
from django.views.decorators.clickjacking import xframe_options_exempt
from django.views.static import serve
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

admin.site.site_header = 'Ronit Prasad — Portfolio Admin'
admin.site.site_title = 'Portfolio Admin'
admin.site.index_title = 'Manage Portfolio Content'

api_v1_patterns = [
    path('profile/', include('apps.profile.urls')),
    path('education/', include('apps.education.urls')),
    path('skills/', include('apps.skills.urls')),
    path('projects/', include('apps.projects.urls')),
    path('certificates/', include('apps.certificates.urls')),
    path('experience/', include('apps.experience.urls')),
    path('social-links/', include('apps.social_links.urls')),
    path('contact/', include('apps.contact.urls')),
]

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include((api_v1_patterns, 'api_v1'))),

    # OpenAPI Schema & Interactive Swagger UI
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
]

# Serve uploaded media files locally during development (exempt from X-Frame-Options
# so certificate PDFs can preview inside the React modal while /admin/ stays protected).
if settings.DEBUG:
    urlpatterns += [
        re_path(
            r'^media/(?P<path>.*)$',
            xframe_options_exempt(serve),
            {'document_root': settings.MEDIA_ROOT},
        ),
    ]
