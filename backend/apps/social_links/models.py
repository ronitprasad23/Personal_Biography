from django.db import models


class SocialLink(models.Model):
    platform_name = models.CharField(unique=True, max_length=100)
    profile_url = models.CharField(max_length=500)
    display_order = models.IntegerField(default=0, blank=True, null=True)
    is_visible = models.BooleanField(default=True, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'social_links'
        verbose_name = 'Social Link'
        verbose_name_plural = 'Social Links'
        ordering = ['display_order', 'platform_name']

    def __str__(self):
        return str(self.platform_name)
