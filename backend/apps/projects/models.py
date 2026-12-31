from django.contrib.postgres.fields import ArrayField
from django.db import models
from apps.common.validators import validate_image_file


class Project(models.Model):
    project_title = models.CharField(max_length=200)
    category = models.CharField(max_length=100, default='Data Analytics')
    description = models.TextField(blank=True, null=True)
    technologies = ArrayField(
        models.TextField(),
        default=list,
        blank=True,
        null=True,
        help_text='Comma-separated technologies, e.g. Python, Pandas, SQL, Power BI',
    )
    project_image = models.ImageField(
        upload_to='projects/',
        max_length=500,
        blank=True,
        null=True,
        validators=[validate_image_file],
        help_text='Upload JPG/PNG/WEBP (max 5 MB). Saved to media/projects/; only path is stored in PostgreSQL.',
    )
    github_url = models.CharField(max_length=500, blank=True, null=True)
    live_url = models.CharField(max_length=500, blank=True, null=True)
    display_order = models.IntegerField(default=0, blank=True, null=True)
    is_featured = models.BooleanField(default=False, blank=True, null=True)
    is_visible = models.BooleanField(default=True, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'projects'
        verbose_name = 'Project / Case Study'
        verbose_name_plural = 'Projects & Case Studies'
        ordering = ['display_order', '-is_featured', '-created_at']

    def __str__(self):
        return f'{self.project_title} ({self.category})'
