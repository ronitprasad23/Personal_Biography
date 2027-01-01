import json
import logging
import urllib.error
import urllib.request
from django.conf import settings
from django.core.mail import EmailMessage
from django.utils import timezone
from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from .serializers import ContactMessageSerializer

logger = logging.getLogger(__name__)

_PLACEHOLDER_MARKERS = {'', 'YOUR_EMAIL_ADDRESS', 'YOUR_GOOGLE_APP_PASSWORD', 'YOUR_PERSONAL_EMAIL_ADDRESS'}
GENERIC_SEND_ERROR = 'Unable to send your message right now. Please try again later.'
SUCCESS_MESSAGE = "Thank you! Your message has been sent successfully. I'll get back to you soon."


def _uses_resend() -> bool:
    return bool((getattr(settings, 'RESEND_API_KEY', '') or '').strip())


def _is_email_configured() -> bool:
    """Verify required backend email settings are present and not left as placeholders."""
    receiver = (getattr(settings, 'CONTACT_RECEIVER_EMAIL', '') or '').strip()
    if receiver in _PLACEHOLDER_MARKERS:
        return False

    if _uses_resend():
        return True

    backend = getattr(settings, 'EMAIL_BACKEND', '')
    if 'smtp' in backend.lower():
        user = (getattr(settings, 'EMAIL_HOST_USER', '') or '').strip()
        password = (getattr(settings, 'EMAIL_HOST_PASSWORD', '') or '').strip()
        if user in _PLACEHOLDER_MARKERS or password in _PLACEHOLDER_MARKERS:
            return False

    return True


def _build_notification_content(instance):
    local_dt = timezone.localtime(instance.created_at) if instance.created_at else timezone.localtime()
    formatted_date = local_dt.strftime('%d %B %Y, %I:%M %p %Z')
    subject = f'New Portfolio Contact Message - {instance.sender_name}'
    body = (
        'New Contact Form Submission\n\n'
        f'Visitor Name: {instance.sender_name}\n'
        f'Visitor Email: {instance.sender_email}\n\n'
        'Message:\n'
        f'{instance.message}\n\n'
        f'Submission Date: {formatted_date}\n'
    )
    return subject, body


def _send_via_resend(subject: str, body: str, receiver_email: str, reply_to: str) -> None:
    """Send contact email over HTTPS via Resend API (works on hosts that block SMTP port 587)."""
    payload = {
        'from': getattr(settings, 'RESEND_FROM_EMAIL', 'Portfolio Contact <onboarding@resend.dev>'),
        'to': [receiver_email],
        'reply_to': reply_to,
        'subject': subject,
        'text': body,
    }
    req = urllib.request.Request(
        'https://api.resend.com/emails',
        data=json.dumps(payload).encode('utf-8'),
        headers={
            'Authorization': f'Bearer {settings.RESEND_API_KEY.strip()}',
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            # Cloudflare WAF blocks Python-urllib's default User-Agent with HTTP 403 (error 1010)
            'User-Agent': 'RonitPortfolioBackend/1.0',
        },
        method='POST',
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            if response.status >= 400:
                raise RuntimeError(f'Resend API returned status {response.status}')
    except urllib.error.HTTPError as exc:
        error_body = exc.read().decode('utf-8', errors='replace')
        logger.error('Resend API rejected request: status=%s body=%s', exc.code, error_body)
        raise RuntimeError(f'Resend API returned status {exc.code}') from exc


def _send_contact_notification(instance) -> None:
    """Send a formatted notification email to CONTACT_RECEIVER_EMAIL with visitor Reply-To."""
    subject, body = _build_notification_content(instance)
    receiver_email = getattr(settings, 'CONTACT_RECEIVER_EMAIL', '').strip()

    if _uses_resend():
        _send_via_resend(subject, body, receiver_email, instance.sender_email)
        return

    from_email = (getattr(settings, 'DEFAULT_FROM_EMAIL', '') or getattr(settings, 'EMAIL_HOST_USER', '')).strip()
    email = EmailMessage(
        subject=subject,
        body=body,
        from_email=from_email,
        to=[receiver_email],
        reply_to=[instance.sender_email],
    )
    email.send(fail_silently=False)


class ContactSubmitView(APIView):
    """
    Public POST-only contact form endpoint with validation, honeypot spam protection,
    per-IP rate limiting, PostgreSQL persistence, and backend-controlled email notification.
    Private messages are NOT exposed via GET — review them in Django Admin.
    """

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'contact'

    @extend_schema(
        summary='Submit a contact form message',
        description=(
            'Validates and saves a contact message in PostgreSQL, then emails the '
            'backend-configured personal inbox with the visitor address set as Reply-To. '
            'GET is disabled so private messages are never exposed publicly.'
        ),
        request=ContactMessageSerializer,
        responses={201: ContactMessageSerializer},
    )
    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {
                    'success': False,
                    'message': 'Please correct the highlighted fields and try again.',
                    'errors': serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        instance = serializer.save()

        if not _is_email_configured():
            logger.error('Contact email notification skipped: email settings are not configured.')
            return Response(
                {
                    'success': False,
                    'message': GENERIC_SEND_ERROR,
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        try:
            _send_contact_notification(instance)
        except Exception:
            logger.exception('Failed to send contact notification email for message id=%s', instance.id)
            return Response(
                {
                    'success': False,
                    'message': GENERIC_SEND_ERROR,
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        return Response(
            {
                'success': True,
                'message': SUCCESS_MESSAGE,
                'data': {
                    'id': instance.id,
                    'created_at': instance.created_at,
                },
            },
            status=status.HTTP_201_CREATED,
        )
