"""
Idempotent seed command populating PostgreSQL `Personal_Biography` with
Ronit Prasad's exact existing verified frontend portfolio records.

Safe to re-run: never drops, overwrites, or duplicates existing records.
"""

from django.core.management.base import BaseCommand
from apps.profile.models import Profile
from apps.education.models import Education
from apps.skills.models import Skill
from apps.projects.models import Project
from apps.certificates.models import Certificate
from apps.social_links.models import SocialLink


class Command(BaseCommand):
    help = 'Seed PostgreSQL Personal_Biography with existing verified frontend data (idempotent).'

    def handle(self, *args, **options):
        # 1. Profile (only created when empty)
        if not Profile.objects.exists():
            Profile.objects.create(
                full_name='Ronit Prasad',
                professional_title='ASPIRING DATA ANALYST & BUSINESS ANALYST',
                tagline='MSc IT Student | Data Analytics & AI',
                about_description=(
                    'I am an MSc IT student specialising in Data Analytics and Artificial Intelligence, '
                    'with a strong interest in Data Analytics and Business Analysis.\n\n'
                    'I enjoy working with data, identifying meaningful patterns, understanding business '
                    'requirements and developing practical solutions.\n\n'
                    'Currently, I am strengthening my analytical, technical and problem-solving skills '
                    'through academic learning, certifications and hands-on projects.'
                ),
                profile_image='profile/Self_photo.png',
                email='ronitprasad.per06@gmail.com',
                resume_url='/Ronit_Prasad_Resume.pdf',
            )
            self.stdout.write(self.style.SUCCESS('Seeded profile (1 record).'))
        else:
            self.stdout.write('Skipped profile (already populated).')

        # 2. Education
        education_rows = [
            {
                'degree': 'MSc IT',
                'specialization': 'Data Analytics & AI',
                'university': 'GLS University',
                'start_year': 2025,
                'end_year': 2027,
                'cgpa': '8.21',
                'description': (
                    'Postgraduate specialisation focused on data analytics, statistical reasoning, '
                    'artificial intelligence foundations, and practical database systems.'
                ),
            },
            {
                'degree': 'BSc IT',
                'specialization': 'Software Development',
                'university': 'Gujarat University',
                'start_year': 2021,
                'end_year': 2024,
                'cgpa': '6.60',
                'description': (
                    'Undergraduate IT foundation covering databases, SQL fundamentals, '
                    'structured problem-solving, and analytical computing concepts.'
                ),
            },
        ]
        edu_created = 0
        for row in education_rows:
            _, created = Education.objects.get_or_create(
                degree=row['degree'],
                university=row['university'],
                defaults=row,
            )
            edu_created += int(created)
        self.stdout.write(self.style.SUCCESS(f'Education ready (+{edu_created} created).'))

        # 3. Skills & Tools (exact Data Analyst & Business Analyst categories)
        skills_rows = [
            # Data Analytics Tools
            ('Microsoft Excel', 'Data Analytics Tools', 1),
            ('SQL', 'Data Analytics Tools', 2),
            ('Python', 'Data Analytics Tools', 3),
            ('Power BI', 'Data Analytics Tools', 4),
            ('PostgreSQL', 'Data Analytics Tools', 5),
            # Data Analysis Libraries
            ('Pandas', 'Data Analysis Libraries', 1),
            ('NumPy', 'Data Analysis Libraries', 2),
            ('Matplotlib', 'Data Analysis Libraries', 3),
            ('Seaborn', 'Data Analysis Libraries', 4),
            ('Scikit-learn', 'Data Analysis Libraries', 5),
            # Business Analysis Tools
            ('Jira', 'Business Analysis Tools', 1),
            ('Confluence', 'Business Analysis Tools', 2),
            ('Microsoft Visio', 'Business Analysis Tools', 3),
            ('Draw.io', 'Business Analysis Tools', 4),
            ('Microsoft Excel', 'Business Analysis Tools', 5),
            # Core Skills — Data Analytics
            ('Data Cleaning', 'Data Analytics', 1),
            ('Exploratory Data Analysis', 'Data Analytics', 2),
            ('SQL Queries', 'Data Analytics', 3),
            ('Data Visualisation', 'Data Analytics', 4),
            ('Statistical Analysis', 'Data Analytics', 5),
            ('Excel Data Analysis', 'Data Analytics', 6),
            ('Basic Machine Learning', 'Data Analytics', 7),
            ('Dashboard Development', 'Data Analytics', 8),
            # Core Skills — Business Analysis
            ('Requirement Gathering', 'Business Analysis', 1),
            ('Requirement Analysis', 'Business Analysis', 2),
            ('Business Process Analysis', 'Business Analysis', 3),
            ('Documentation', 'Business Analysis', 4),
            ('User Stories', 'Business Analysis', 5),
            ('Use Cases', 'Business Analysis', 6),
            ('Process Flow Diagrams', 'Business Analysis', 7),
            ('Stakeholder Communication', 'Business Analysis', 8),
            ('Problem-Solving', 'Business Analysis', 9),
            ('Basic Agile Methodology', 'Business Analysis', 10),
            ('Analytical Thinking', 'Business Analysis', 11),
        ]
        skills_created = 0
        for name, category, order in skills_rows:
            _, created = Skill.objects.get_or_create(
                skill_name=name,
                category=category,
                defaults={'display_order': order, 'is_visible': True},
            )
            skills_created += int(created)
        self.stdout.write(self.style.SUCCESS(f'Skills ready (+{skills_created} created).'))

        # 4. Projects (4 Data Analytics + 5 Business Analysis Practice Case Studies)
        projects_rows = [
            {
                'project_title': 'Netflix Movie Data Analysis',
                'category': 'Data Analytics',
                'description': (
                    'Analyse Netflix content data to identify trends in movie and TV show releases, '
                    'genres, ratings and content distribution.'
                ),
                'technologies': ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
                'project_image': 'projects/project-netflix-analysis.jpg',
                'display_order': 1,
                'is_featured': True,
            },
            {
                'project_title': 'Credit Card Fraud Detection System',
                'category': 'Data Analytics',
                'description': (
                    'Analyse transaction data and develop a machine learning-based approach to '
                    'identify potentially fraudulent transactions.'
                ),
                'technologies': ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
                'project_image': 'projects/project-fraud-detection.jpg',
                'display_order': 2,
                'is_featured': True,
            },
            {
                'project_title': 'E-commerce Customer Analytics',
                'category': 'Data Analytics',
                'description': (
                    'Analyse customer purchasing behaviour, sales performance, customer segmentation '
                    'and business trends.'
                ),
                'technologies': ['SQL', 'Python', 'Excel', 'Power BI'],
                'project_image': 'projects/project-ecommerce-analytics.jpg',
                'display_order': 3,
                'is_featured': True,
            },
            {
                'project_title': 'Sales Forecasting and Anomaly Detection',
                'category': 'Data Analytics',
                'description': (
                    'Analyse historical sales data, identify unusual sales patterns and explore '
                    'forecasting techniques to support business decisions.'
                ),
                'technologies': ['Python', 'Pandas', 'SQL', 'Data Visualisation'],
                'project_image': None,
                'display_order': 4,
                'is_featured': False,
            },
            {
                'project_title': 'Business Requirements Analysis',
                'category': 'Business Analysis',
                'description': (
                    'Structured practice exercise framing business needs, stakeholder priorities, '
                    'and clear functional requirements from an ambiguous problem brief.'
                ),
                'technologies': ['Requirement Gathering', 'Documentation', 'Excel'],
                'project_image': None,
                'display_order': 5,
                'is_featured': False,
            },
            {
                'project_title': 'E-commerce Business Process Analysis',
                'category': 'Business Analysis',
                'description': (
                    'Practice case study mapping an online order-to-fulfilment workflow to spot '
                    'handoff friction, delays, and reporting blind spots.'
                ),
                'technologies': ['Process Flow Diagrams', 'Draw.io', 'Business Process Analysis'],
                'project_image': None,
                'display_order': 6,
                'is_featured': False,
            },
            {
                'project_title': 'Customer Journey Analysis',
                'category': 'Business Analysis',
                'description': (
                    'Practice exercise examining user touchpoints from discovery through repeat '
                    'engagement to surface drop-off risks and experience gaps.'
                ),
                'technologies': ['Analytical Thinking', 'Stakeholder Communication', 'Confluence'],
                'project_image': None,
                'display_order': 7,
                'is_featured': False,
            },
            {
                'project_title': 'Business Process Improvement',
                'category': 'Business Analysis',
                'description': (
                    'Structured practice study comparing manual reporting workflows against '
                    'streamlined approaches to reduce repetitive effort and errors.'
                ),
                'technologies': ['Problem-Solving', 'Microsoft Visio', 'Draw.io', 'Excel'],
                'project_image': None,
                'display_order': 8,
                'is_featured': False,
            },
            {
                'project_title': 'Requirement Documentation and User Stories',
                'category': 'Business Analysis',
                'description': (
                    'Practice portfolio artifact demonstrating user stories, acceptance criteria, '
                    'use cases, and basic Agile backlog structuring.'
                ),
                'technologies': ['User Stories', 'Use Cases', 'Jira', 'Basic Agile'],
                'project_image': None,
                'display_order': 9,
                'is_featured': False,
            },
        ]
        proj_created = 0
        for row in projects_rows:
            _, created = Project.objects.get_or_create(
                project_title=row['project_title'],
                defaults={**row, 'is_visible': True},
            )
            proj_created += int(created)
        self.stdout.write(self.style.SUCCESS(f'Projects ready (+{proj_created} created).'))

        # 5. Certificates & Achievements
        cert_rows = [
            {
                'certificate_name': 'NPTEL Certification (80%)',
                'certificate_type': 'Certification',
                'issuing_organization': 'NPTEL — Add Exact Course Name',
                'description': (
                    'Placeholder entry for your verified NPTEL certification (80% score). '
                    'Attach the certificate image or PDF in Django Admin once ready.'
                ),
            },
            {
                'certificate_name': 'Data Analytics Certificate',
                'certificate_type': 'Certification',
                'issuing_organization': 'Issuing Organisation Placeholder',
                'description': (
                    'Reserved space for a data analytics, SQL, Power BI, or Python certification. '
                    'Supports image or PDF upload via Django Admin.'
                ),
            },
            {
                'certificate_name': 'Artificial Intelligence & ML Foundations',
                'certificate_type': 'Certification',
                'issuing_organization': 'Issuing Organisation Placeholder',
                'description': (
                    'Reserved space for coursework or verified credentials in Artificial Intelligence '
                    'and Machine Learning.'
                ),
            },
            {
                'certificate_name': 'Cyber Shadez 2026 – Cyber Hunt (1st Prize)',
                'certificate_type': 'Achievement',
                'issuing_organization': 'Cyber Shadez 2026',
                'description': (
                    'Secured first place in the Cyber Hunt competition, demonstrating analytical '
                    'thinking and structured problem-solving under time constraints.'
                ),
            },
            {
                'certificate_name': 'Cyber Shadez 2026 – Code Rewind (2nd Prize)',
                'certificate_type': 'Achievement',
                'issuing_organization': 'Cyber Shadez 2026',
                'description': (
                    'Earned second place in the Code Rewind event, applying strong logic '
                    'and debugging accuracy.'
                ),
            },
            {
                'certificate_name': 'NPTEL Certification (80% Score)',
                'certificate_type': 'Achievement',
                'issuing_organization': 'NPTEL',
                'description': (
                    'Completed NPTEL coursework with an 80% score. Update the specific course title '
                    'inside Django Admin.'
                ),
            },
        ]
        cert_created = 0
        for row in cert_rows:
            _, created = Certificate.objects.get_or_create(
                certificate_name=row['certificate_name'],
                certificate_type=row['certificate_type'],
                defaults=row,
            )
            cert_created += int(created)
        self.stdout.write(self.style.SUCCESS(f'Certificates & Achievements ready (+{cert_created} created).'))

        # 6. Social Links (editable placeholders — update directly in Django Admin)
        social_rows = [
            ('LinkedIn', 'https://www.linkedin.com/in/ronit-prasad-aaa0122a2/', 1),
            ('GitHub', 'https://github.com/ronitprasad23', 2),
        ]
        social_created = 0
        for platform, url, order in social_rows:
            _, created = SocialLink.objects.get_or_create(
                platform_name=platform,
                defaults={'profile_url': url, 'display_order': order, 'is_visible': True},
            )
            social_created += int(created)
        self.stdout.write(self.style.SUCCESS(f'Social links ready (+{social_created} created).'))

        self.stdout.write(self.style.SUCCESS('\nPortfolio database seeding complete!'))
