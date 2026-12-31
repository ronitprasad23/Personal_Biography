from django.db import models


class Skill(models.Model):
    # Matches PostgreSQL CHECK constraint: proficiency_level IN ('Beginner', 'Intermediate', 'Advanced')
    PROFICIENCY_CHOICES = [
        ('Beginner', 'Beginner'),
        ('Intermediate', 'Intermediate'),
        ('Advanced', 'Advanced'),
    ]

    skill_name = models.CharField(max_length=150)
    category = models.CharField(max_length=100)
    proficiency_level = models.CharField(
        max_length=50,
        choices=PROFICIENCY_CHOICES,
        blank=True,
        null=True,
        help_text='Optional. Allowed values: Beginner, Intermediate, Advanced.',
    )
    display_order = models.IntegerField(default=0, blank=True, null=True)
    is_visible = models.BooleanField(default=True, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'skills'
        verbose_name = 'Skill / Tool'
        verbose_name_plural = 'Skills & Tools'
        ordering = ['category', 'display_order', 'skill_name']

    def __str__(self):
        return f'{self.skill_name} ({self.category})'
