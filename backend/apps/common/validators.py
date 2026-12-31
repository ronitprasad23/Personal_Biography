import os
from django.core.exceptions import ValidationError

ALLOWED_IMAGE_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.webp'}
ALLOWED_CERT_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.webp', '.pdf'}
MAX_IMAGE_SIZE_MB = 5


def validate_image_file(value):
    """Validate uploaded image extension and size (max 5 MB)."""
    ext = os.path.splitext(value.name)[1].lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise ValidationError(
            f'Unsupported image format "{ext}". Allowed formats: JPG, JPEG, PNG, WEBP.'
        )
    max_bytes = MAX_IMAGE_SIZE_MB * 1024 * 1024
    if value.size > max_bytes:
        raise ValidationError(
            f'Image file is too large ({value.size / (1024 * 1024):.2f} MB). '
            f'Maximum allowed size is {MAX_IMAGE_SIZE_MB} MB.'
        )


def validate_certificate_file(value):
    """Validate uploaded certificate file (image or PDF, max 5 MB)."""
    ext = os.path.splitext(value.name)[1].lower()
    if ext not in ALLOWED_CERT_EXTENSIONS:
        raise ValidationError(
            f'Unsupported file format "{ext}". Allowed formats: JPG, JPEG, PNG, WEBP, PDF.'
        )
    max_bytes = MAX_IMAGE_SIZE_MB * 1024 * 1024
    if value.size > max_bytes:
        raise ValidationError(
            f'File is too large ({value.size / (1024 * 1024):.2f} MB). '
            f'Maximum allowed size is {MAX_IMAGE_SIZE_MB} MB.'
        )
