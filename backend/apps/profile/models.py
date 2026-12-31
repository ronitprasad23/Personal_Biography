from django.db import models
from apps.common.validators import validate_image_file


class Profile(models.Model):
    full_name = models.CharField(max_length=150)
    professional_title = models.CharField(max_length=200, blank=True, null=True)
    tagline = models.TextField(blank=True, null=True)
    about_description = models.TextField(blank=True, null=True)
    profile_image = models.ImageField(
        upload_to='profile/',
        max_length=500,
        blank=True,
        null=True,
        validators=[validate_image_file],
        help_text='Stored in media/profile/. Only the path is saved in PostgreSQL.',
    )
    email = models.EmailField(max_length=150, blank=True, null=True)
    resume_url = models.CharField(max_length=500, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'profile'
        verbose_name = 'Profile'
        verbose_name_plural = 'Profile'
        ordering = ['-updated_at', '-id']

    def __str__(self):
        return f'{self.full_name} — {self.professional_title or ""}'.strip(' —')
