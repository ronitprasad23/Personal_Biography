from django.db import models
from apps.common.validators import validate_certificate_file


class Certificate(models.Model):
    certificate_name = models.CharField(max_length=250)
    certificate_type = models.CharField(max_length=100, blank=True, null=True, default='Certification')
    issuing_organization = models.CharField(max_length=200, blank=True, null=True)
    issue_date = models.DateField(blank=True, null=True)
    credential_id = models.CharField(max_length=200, blank=True, null=True)
    credential_url = models.CharField(max_length=500, blank=True, null=True)
    certificate_image = models.FileField(
        upload_to='certificates/',
        max_length=500,
        blank=True,
        null=True,
        validators=[validate_certificate_file],
        help_text='Upload certificate image (JPG/PNG/WEBP) or PDF (max 5 MB).',
    )
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'certificates'
        verbose_name = 'Certificate / Achievement'
        verbose_name_plural = 'Certificates & Achievements'
        ordering = ['-issue_date', '-created_at']

    def __str__(self):
        return f'{self.certificate_name} ({self.certificate_type or "Certification"})'
