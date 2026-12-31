from io import BytesIO
import tempfile
from PIL import Image
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from rest_framework.test import APIClient
from apps.projects.models import Project
from apps.projects.serializers import ProjectUploadSerializer


def make_test_image(filename='test.png', fmt='PNG'):
    buffer = BytesIO()
    img = Image.new('RGB', (16, 16), color=(54, 185, 233))
    img.save(buffer, format=fmt)
    buffer.seek(0)
    return SimpleUploadedFile(filename, buffer.read(), content_type=f'image/{fmt.lower()}')


@override_settings(MEDIA_ROOT=tempfile.mkdtemp())
class ProjectsAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.project = Project.objects.create(
            project_title='Netflix Movie Data Analysis',
            category='Data Analytics',
            description='Exploratory analysis of catalogue release trends and genres.',
            technologies=['Python', 'Pandas', 'Seaborn'],
            project_image=make_test_image('netflix.png'),
            is_featured=True,
            is_visible=True,
        )

    def test_list_projects_returns_media_url(self):
        res = self.client.get('/api/v1/projects/')
        self.assertEqual(res.status_code, 200)
        results = res.data['results']
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]['project_title'], 'Netflix Movie Data Analysis')
        self.assertTrue(results[0]['image_url'].endswith('.png'))
        self.assertIn('/media/projects/', results[0]['image_url'])

    def test_filter_by_category(self):
        res_ba = self.client.get('/api/v1/projects/?category=Business Analysis')
        self.assertEqual(res_ba.status_code, 200)
        self.assertEqual(len(res_ba.data['results']), 0)

    def test_upload_serializer_accepts_optional_urls_and_image(self):
        serializer = ProjectUploadSerializer(
            data={
                'project_title': 'Sales Forecast Demo',
                'category': 'Data Analytics',
                'description': 'Planned project with image only and no links.',
                'project_image': make_test_image('sales.png'),
            }
        )
        self.assertTrue(serializer.is_valid(), serializer.errors)
        saved = serializer.save()
        self.assertIsNone(saved.github_url)
        self.assertIsNone(saved.live_url)
        self.assertTrue(saved.project_image.name.startswith('projects/'))

    def test_rejects_unsupported_image_extension(self):
        bad_file = SimpleUploadedFile('script.txt', b'not an image', content_type='text/plain')
        serializer = ProjectUploadSerializer(
            data={
                'project_title': 'Invalid Upload',
                'category': 'Data Analytics',
                'description': 'Should fail validation.',
                'project_image': bad_file,
            }
        )
        self.assertFalse(serializer.is_valid())
        self.assertIn('project_image', serializer.errors)
