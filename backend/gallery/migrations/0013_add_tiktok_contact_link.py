from django.db import migrations


def add_tiktok_contact_link(apps, schema_editor):
    ContactLink = apps.get_model("gallery", "ContactLink")
    database = schema_editor.connection.alias
    link, _ = ContactLink.objects.using(database).get_or_create(
        label="TikTok",
        defaults={
            "url": "https://www.tiktok.com/@hiltunenphotograp?_r=1&_t=ZN-9BaolWc5Z2M",
            "destination_type": "url",
            "is_published": True,
            "display_order": 3,
        },
    )
    if not link.url:
        link.url = "https://www.tiktok.com/@hiltunenphotograp?_r=1&_t=ZN-9BaolWc5Z2M"
        link.destination_type = "url"
        link.is_published = True
        link.save(
            using=database,
            update_fields=("url", "destination_type", "is_published"),
        )


class Migration(migrations.Migration):
    dependencies = [
        ("gallery", "0012_migrate_whatsapp_phone"),
    ]

    operations = [
        migrations.RunPython(add_tiktok_contact_link, migrations.RunPython.noop),
    ]
