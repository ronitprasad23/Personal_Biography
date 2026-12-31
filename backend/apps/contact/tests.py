from unittest.mock import patch
from django.core import mail
from django.test import TestCase, override_settings
from rest_framework.test import APIClient
from apps.contact.models import ContactMessage


EMAIL_TEST_SETTINGS = {
    'EMAIL_BACKEND': 'django.core.mail.backends.locmem.EmailBackend',
    'EMAIL_HOST_USER': 'owner@example.com',
    'EMAIL_HOST_PASSWORD': 'test-app-password',
    'DEFAULT_FROM_EMAIL': 'owner@example.com',
    'CONTACT_RECEIVER_EMAIL': 'ronit.inbox@example.com',
}


@override_settings(**EMAIL_TEST_SETTINGS)
class ContactAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_submit_valid_contact_message_sends_email_with_reply_to(self):
        payload = {
            'sender_name': 'Aarav Patel',
            'sender_email': 'aarav@example.com',
            'subject': 'Internship Opportunity',
            'message': 'Hello Ronit, we would love to discuss a Data Analyst internship.',
            # Attempted destination spoof must be ignored completely by backend
            'to': 'attacker@evil.example.com',
        }
        res = self.client.post('/api/v1/contact/', payload, format='json')
        self.assertEqual(res.status_code, 201)
        self.assertTrue(res.data['success'])
        self.assertEqual(
            res.data['message'],
            "Thank you! Your message has been sent successfully. I'll get back to you soon.",
        )
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(len(mail.outbox), 1)

        sent = mail.outbox[0]
        self.assertEqual(sent.subject, 'New Portfolio Contact Message - Aarav Patel')
        self.assertEqual(sent.from_email, 'owner@example.com')
        self.assertEqual(sent.to, ['ronit.inbox@example.com'])
        self.assertEqual(sent.reply_to, ['aarav@example.com'])
        self.assertIn('Visitor Name: Aarav Patel', sent.body)
        self.assertIn('Visitor Email: aarav@example.com', sent.body)
        self.assertIn('Hello Ronit, we would love to discuss a Data Analyst internship.', sent.body)
        self.assertIn('Submission Date:', sent.body)

    def test_smtp_failure_returns_503_without_leaking_error(self):
        payload = {
            'sender_name': 'Aarav Patel',
            'sender_email': 'aarav@example.com',
            'message': 'Testing SMTP failure safety handling cleanly.',
        }
        with patch('apps.contact.views.EmailMessage.send', side_effect=RuntimeError('SMTP secret leak')):
            res = self.client.post('/api/v1/contact/', payload, format='json')

        self.assertEqual(res.status_code, 503)
        self.assertFalse(res.data['success'])
        self.assertEqual(
            res.data['message'],
            'Unable to send your message right now. Please try again later.',
        )
        self.assertNotIn('SMTP secret leak', str(res.data))

    def test_unconfigured_email_placeholders_return_503(self):
        with override_settings(
            EMAIL_BACKEND='django.core.mail.backends.smtp.EmailBackend',
            EMAIL_HOST_USER='YOUR_EMAIL_ADDRESS',
            EMAIL_HOST_PASSWORD='YOUR_GOOGLE_APP_PASSWORD',
            CONTACT_RECEIVER_EMAIL='YOUR_PERSONAL_EMAIL_ADDRESS',
        ):
            res = self.client.post(
                '/api/v1/contact/',
                {
                    'sender_name': 'Test User',
                    'sender_email': 'test@example.com',
                    'message': 'Should return safe error when credentials are placeholders.',
                },
                format='json',
            )
        self.assertEqual(res.status_code, 503)
        self.assertFalse(res.data['success'])
        self.assertEqual(len(mail.outbox), 0)

    def test_get_contact_is_not_allowed_publicly(self):
        res = self.client.get('/api/v1/contact/')
        self.assertEqual(res.status_code, 405)

    def test_rejects_empty_and_invalid_fields_without_sending_email(self):
        res = self.client.post(
            '/api/v1/contact/',
            {'sender_name': '', 'sender_email': 'not-an-email', 'message': 'hi'},
            format='json',
        )
        self.assertEqual(res.status_code, 400)
        self.assertFalse(res.data['success'])
        self.assertIn('sender_name', res.data['errors'])
        self.assertIn('sender_email', res.data['errors'])
        self.assertIn('message', res.data['errors'])
        self.assertEqual(len(mail.outbox), 0)

    def test_honeypot_blocks_bot_submission_without_sending_email(self):
        res = self.client.post(
            '/api/v1/contact/',
            {
                'sender_name': 'Bot User',
                'sender_email': 'bot@example.com',
                'message': 'Automated spam message trying to submit.',
                'website': 'https://spam.example.com',
            },
            format='json',
        )
        self.assertEqual(res.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)
        self.assertEqual(len(mail.outbox), 0)
