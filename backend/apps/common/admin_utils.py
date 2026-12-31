from django.utils.html import format_html


def render_image_preview(file_field, width=110, height=68):
    """Render a safe HTML thumbnail preview inside Django Admin."""
    if not file_field:
        return 'No image uploaded'
    name = getattr(file_field, 'name', '')
    if name.lower().endswith('.pdf'):
        return format_html('<a href="{}" target="_blank" rel="noopener">View PDF</a>', file_field.url)
    return format_html(
        '<img src="{}" style="width:{}px;height:{}px;object-fit:cover;'
        'border-radius:8px;border:1px solid #383838;" alt="Preview" />',
        file_field.url,
        width,
        height,
    )
