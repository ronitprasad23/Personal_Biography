from django.test import TestCase
from rest_framework.test import APIClient
from apps.profile.models import Profile
from apps.education.models import Education
from apps.skills.models import Skill
from apps.social_links.models import SocialLink


class PortfolioEndpointsTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        Profile.objects.create(
            full_name='Ronit Prasad',
            about_description='MSc IT student specialising in Data Analytics and AI.',
            email='ronit.prasad@example.com',
        )
        Education.objects.create(
            degree='MSc IT',
            specialization='Data Analytics & AI',
            university='GLS University',
            start_year=2025,
            end_year=2027,
            cgpa='8.21',
        )
        Skill.objects.create(skill_name='SQL', category='Data Analytics Tools', proficiency_level='Intermediate')
        Skill.objects.create(skill_name='Requirement Gathering', category='Business Analysis')
        SocialLink.objects.create(platform_name='LinkedIn', profile_url='https://linkedin.com/in/example')

    def test_profile_endpoint(self):
        res = self.client.get('/api/v1/profile/')
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data['full_name'], 'Ronit Prasad')

    def test_education_endpoint(self):
        res = self.client.get('/api/v1/education/')
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data['results'][0]['cgpa'], '8.21')

    def test_skills_filter_by_category(self):
        res = self.client.get('/api/v1/skills/?category=Data Analytics Tools')
        self.assertEqual(res.status_code, 200)
        self.assertEqual(len(res.data['results']), 1)
        self.assertEqual(res.data['results'][0]['skill_name'], 'SQL')

    def test_social_links_and_schema_endpoints(self):
        self.assertEqual(self.client.get('/api/v1/social-links/').status_code, 200)
        self.assertEqual(self.client.get('/api/schema/').status_code, 200)
        self.assertEqual(self.client.get('/api/docs/').status_code, 200)
