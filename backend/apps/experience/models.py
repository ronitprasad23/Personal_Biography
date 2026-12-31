from django.db import models


class Experience(models.Model):
    company_name = models.CharField(max_length=200)
    job_title = models.CharField(max_length=150)
    employment_type = models.CharField(max_length=100, blank=True, null=True)
    start_date = models.DateField(blank=True, null=True)
    end_date = models.DateField(blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    is_current = models.BooleanField(default=False, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'experience'
        verbose_name = 'Experience'
        verbose_name_plural = 'Experience & Internships'
        ordering = ['-start_date', '-id']

    def __str__(self):
        return f'{self.job_title} at {self.company_name}'
