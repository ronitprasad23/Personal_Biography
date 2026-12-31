from django.db import models


class Education(models.Model):
    degree = models.CharField(max_length=150)
    specialization = models.CharField(max_length=200, blank=True, null=True)
    university = models.CharField(max_length=200)
    start_year = models.SmallIntegerField(blank=True, null=True)
    end_year = models.SmallIntegerField(blank=True, null=True)
    cgpa = models.DecimalField(max_digits=4, decimal_places=2, blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'education'
        verbose_name = 'Education'
        verbose_name_plural = 'Education'
        ordering = ['-start_year', '-id']

    def __str__(self):
        period = f'{self.start_year or ""}–{self.end_year or "Present"}'.strip('–')
        return f'{self.degree} ({self.university}, {period})'
