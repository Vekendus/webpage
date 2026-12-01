from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("gallery", "0013_add_tiktok_contact_link"),
    ]

    operations = [
        migrations.AlterField(
            model_name="portfoliophoto",
            name="title",
            field=models.CharField(
                blank=True,
                default="",
                help_text="Jätä tyhjäksi, jos haluat julkaista kuvan ilman otsikkoa.",
                max_length=150,
                verbose_name="otsikko (valinnainen)",
            ),
        ),
    ]
