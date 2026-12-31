"""
Django settings for Ronit Prasad's Personal Portfolio Backend.

All secrets and environment-specific settings are loaded from `.env`
via `python-dotenv`. No credentials are hardcoded in this file.
"""

import importlib.util
import os
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent

# Load environment variables from backend/.env
load_dotenv(BASE_DIR / '.env')


def get_bool(name, default=False):
    value = os.environ.get(name)
    if value is None:
        return default
    return value.strip().lower() in {'1', 'true', 'yes', 'on'}


def get_csv(name, default=''):
    raw = os.environ.get(name, default)
    return [item.strip() for item in raw.split(',') if item.strip()]


# Core Security Settings
SECRET_KEY = os.environ.get('SECRET_KEY')
if not SECRET_KEY:
    raise RuntimeError('SECRET_KEY is not set. Configure it inside backend/.env.')

DEBUG = get_bool('DEBUG', default=False)
ALLOWED_HOSTS = get_csv('ALLOWED_HOSTS', default='localhost,127.0.0.1')
RENDER_EXTERNAL_HOSTNAME = os.environ.get('RENDER_EXTERNAL_HOSTNAME', '').strip()
if RENDER_EXTERNAL_HOSTNAME and RENDER_EXTERNAL_HOSTNAME not in ALLOWED_HOSTS:
    ALLOWED_HOSTS.append(RENDER_EXTERNAL_HOSTNAME)

# Check optional production packages so local dev works identically even before installing them.
_HAS_WHITENOISE = importlib.util.find_spec('whitenoise') is not None
_HAS_CLOUDINARY = (
    importlib.util.find_spec('cloudinary') is not None
    and importlib.util.find_spec('cloudinary_storage') is not None
)
CLOUDINARY_CLOUD_NAME = os.environ.get('CLOUDINARY_CLOUD_NAME', '').strip()
CLOUDINARY_API_KEY = os.environ.get('CLOUDINARY_API_KEY', '').strip()
CLOUDINARY_API_SECRET = os.environ.get('CLOUDINARY_API_SECRET', '').strip()
USE_CLOUDINARY = (
    _HAS_CLOUDINARY
    and bool(CLOUDINARY_CLOUD_NAME and CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET)
)

# Application Definition
INSTALLED_APPS = [
    # Django built-ins
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # Third-party apps
    'rest_framework',
    'corsheaders',
    'drf_spectacular',
    *(
        ['cloudinary_storage', 'cloudinary']
        if USE_CLOUDINARY
        else []
    ),

    # Portfolio apps
    'apps.profile',
    'apps.education',
    'apps.skills',
    'apps.projects',
    'apps.certificates',
    'apps.experience',
    'apps.social_links',
    'apps.contact',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # Must stay high for CORS preflight headers
    'django.middleware.security.SecurityMiddleware',
    *(['whitenoise.middleware.WhiteNoiseMiddleware'] if _HAS_WHITENOISE else []),
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

# Database — Supports Neon via DATABASE_URL (for Render/production) while keeping
# local PostgreSQL `Personal_Biography` working seamlessly when DATABASE_URL is unset.
USE_SQLITE_FOR_TESTS = get_bool('USE_SQLITE_FOR_TESTS', default=False)
DATABASE_URL = os.environ.get('DATABASE_URL', '').strip()

if USE_SQLITE_FOR_TESTS:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }
elif DATABASE_URL:
    _parsed = urlparse(DATABASE_URL)
    _query = parse_qs(_parsed.query)
    _db_options = {}
    if 'sslmode' in _query and _query['sslmode']:
        _db_options['sslmode'] = _query['sslmode'][0]

    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.postgresql',
            'NAME': unquote(_parsed.path.lstrip('/')),
            'USER': unquote(_parsed.username or ''),
            'PASSWORD': unquote(_parsed.password or ''),
            'HOST': _parsed.hostname or '',
            'PORT': str(_parsed.port or 5432),
            'CONN_MAX_AGE': 60,
            **({'OPTIONS': _db_options} if _db_options else {}),
        }
    }
else:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.postgresql',
            'NAME': os.environ.get('DB_NAME', 'Personal_Biography'),
            'USER': os.environ.get('DB_USER', 'postgres'),
            'PASSWORD': os.environ.get('DB_PASSWORD', ''),
            'HOST': os.environ.get('DB_HOST', 'localhost'),
            'PORT': os.environ.get('DB_PORT', '5432'),
            'CONN_MAX_AGE': 60,
        }
    }

# Password Validation
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# Internationalization
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Asia/Kolkata'
USE_I18N = True
USE_TZ = True

# Static & Media Files
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_DIRS = [BASE_DIR / 'static']

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# Storage backends: Cloudinary (when configured on Render) + WhiteNoise static serving
STORAGES = {
    'default': {
        'BACKEND': (
            'cloudinary_storage.storage.MediaCloudinaryStorage'
            if USE_CLOUDINARY
            else 'django.core.files.storage.FileSystemStorage'
        ),
    },
    'staticfiles': {
        'BACKEND': (
            'whitenoise.storage.CompressedManifestStaticFilesStorage'
            if (_HAS_WHITENOISE and not DEBUG)
            else 'django.contrib.staticfiles.storage.StaticFilesStorage'
        ),
    },
}

if USE_CLOUDINARY:
    CLOUDINARY_STORAGE = {
        'CLOUD_NAME': CLOUDINARY_CLOUD_NAME,
        'API_KEY': CLOUDINARY_API_KEY,
        'API_SECRET': CLOUDINARY_API_SECRET,
    }

# Default Primary Key Field Type
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# CORS Configuration (React frontend origin)
def _normalize_origin(raw_url: str) -> str:
    """Normalize URL to strict scheme://host[:port] format required by django-cors-headers."""
    value = raw_url.strip()
    if not value:
        return ''
    parsed = urlparse(value)
    if parsed.scheme and parsed.netloc:
        return f'{parsed.scheme}://{parsed.netloc}'
    return value.rstrip('/')


FRONTEND_URL = _normalize_origin(os.environ.get('FRONTEND_URL', 'http://localhost:5173'))
_default_origins = [
    FRONTEND_URL,
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:4173',
    'http://127.0.0.1:4173',
]
_configured_origins = [_normalize_origin(u) for u in get_csv('CORS_ALLOWED_ORIGINS', default='')]
CORS_ALLOWED_ORIGINS = [u for u in dict.fromkeys(_configured_origins or _default_origins) if u]
# Allow both production and preview Vercel deployments for this portfolio project
CORS_ALLOWED_ORIGIN_REGEXES = [
    r'^https://personal-biography(?:-[a-z0-9-]+)?\.vercel\.app$',
]
CORS_ALLOW_CREDENTIALS = False
CSRF_TRUSTED_ORIGINS = list(
    dict.fromkeys(
        CORS_ALLOWED_ORIGINS
        + ([f'https://{RENDER_EXTERNAL_HOSTNAME}'] if RENDER_EXTERNAL_HOSTNAME else [])
    )
)

# Django REST Framework
REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ],
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
        'rest_framework.renderers.BrowsableAPIRenderer',
    ],
    'DEFAULT_SCHEMA_CLASS': 'drf_spectacular.openapi.AutoSchema',
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
    'DEFAULT_THROTTLE_CLASSES': [
        'rest_framework.throttling.AnonRateThrottle',
    ],
    'DEFAULT_THROTTLE_RATES': {
        # Generous read-only limit so portfolio page loads & dev reloads never trigger 429;
        # Contact form keeps its own strict per-IP anti-spam throttle.
        'anon': '10000/hour' if DEBUG else '1000/hour',
        'contact': '20/hour' if DEBUG else '5/hour',
    },
}

# OpenAPI / Swagger Documentation (drf-spectacular)
SPECTACULAR_SETTINGS = {
    'TITLE': "Ronit Prasad — Portfolio API",
    'DESCRIPTION': (
        "REST API powering Ronit Prasad's Data Analyst & Business Analyst portfolio website. "
        "All portfolio endpoints are public read-only except POST /api/v1/contact/."
    ),
    'VERSION': '1.0.0',
    'SERVE_INCLUDE_SCHEMA': False,
    'COMPONENT_SPLIT_REQUEST': True,
}

# Email Notification Configuration (Gmail SMTP via backend/.env — never hardcoded)
EMAIL_BACKEND = os.environ.get('EMAIL_BACKEND', 'django.core.mail.backends.smtp.EmailBackend')
EMAIL_HOST = os.environ.get('EMAIL_HOST', 'smtp.gmail.com')
EMAIL_PORT = int(os.environ.get('EMAIL_PORT', '587'))
EMAIL_USE_TLS = get_bool('EMAIL_USE_TLS', default=True)
EMAIL_HOST_USER = os.environ.get('EMAIL_HOST_USER', '')
EMAIL_HOST_PASSWORD = os.environ.get('EMAIL_HOST_PASSWORD', '')
EMAIL_TIMEOUT = int(os.environ.get('EMAIL_TIMEOUT', '10'))
DEFAULT_FROM_EMAIL = os.environ.get('DEFAULT_FROM_EMAIL', EMAIL_HOST_USER)
CONTACT_RECEIVER_EMAIL = os.environ.get('CONTACT_RECEIVER_EMAIL', '')
# Optional HTTP email API key (recommended on Render free tier where SMTP port 587 is blocked)
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '').strip()
RESEND_FROM_EMAIL = os.environ.get('RESEND_FROM_EMAIL', 'Portfolio Contact <onboarding@resend.dev>').strip()

# Basic Production Security Defaults (active when DEBUG=False)
if not DEBUG:
    SECURE_CONTENT_TYPE_NOSNIFF = True
    X_FRAME_OPTIONS = 'DENY'
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
