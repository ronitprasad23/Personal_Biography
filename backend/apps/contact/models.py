from django.db import models


class ContactMessage(models.Model):
    # Matches PostgreSQL CHECK constraint: status IN ('New', 'Read', 'Replied')
    STATUS_CHOICES = [
        ('New', 'New'),
        ('Read', 'Read'),
        ('Replied', 'Replied'),
    ]

    sender_name = models.CharField(max_length=150)
    sender_email = models.EmailField(max_length=150)
    subject = models.CharField(max_length=250, blank=True, null=True, default='Portfolio Inquiry')
    message = models.TextField()
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, blank=True, null=True, default='New')
    created_at = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'contact_messages'
        verbose_name = 'Contact Message'
        verbose_name_plural = 'Contact Messages'
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.sender_name} — {self.subject or "Inquiry"} ({self.status or "New"})'
