from django.db import migrations


OLD_IMAGE = "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80"
# Taj Mahal through an Arch, Kritesh Kaushik, Pexels License.
# https://www.pexels.com/photo/taj-mahal-through-an-arch-2413613/
NEW_IMAGE = "https://images.pexels.com/photos/2413613/pexels-photo-2413613.jpeg?auto=compress&cs=tinysrgb&w=1600"


def update_image(apps, schema_editor):
    GalleryImage = apps.get_model("gallery", "GalleryImage")
    GalleryImage.objects.using(schema_editor.connection.alias).filter(
        category="agra", image_url=OLD_IMAGE
    ).update(
        image_url=NEW_IMAGE,
        alt_es="Taj Mahal visto desde un arco en Agra",
        alt_hi="आगरा में मेहराब से दिखता ताजमहल",
    )


def restore_image(apps, schema_editor):
    GalleryImage = apps.get_model("gallery", "GalleryImage")
    GalleryImage.objects.using(schema_editor.connection.alias).filter(
        category="agra", image_url=NEW_IMAGE
    ).update(
        image_url=OLD_IMAGE,
        alt_es="Taj Mahal al amanecer en Agra",
        alt_hi="आगरा में सूर्योदय के समय ताजमहल",
    )


class Migration(migrations.Migration):
    dependencies = [("gallery", "0001_initial")]

    operations = [migrations.RunPython(update_image, restore_image)]
