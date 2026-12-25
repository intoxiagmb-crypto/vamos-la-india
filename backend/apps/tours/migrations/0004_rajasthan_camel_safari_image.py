from django.db import migrations


OLD_IMAGE = "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80"
# Thar Desert, Jaisalmer, by Ivy Aralia Nizar (Unsplash License).
# https://unsplash.com/photos/Bz3aP1lagp4
NEW_IMAGE = "https://images.unsplash.com/photo-1605424230827-2eba216261b2?auto=format&fit=crop&crop=bottom&w=1600&h=1000&q=85"


def update_image(apps, schema_editor):
    Tour = apps.get_model("tours", "Tour")
    Tour.objects.using(schema_editor.connection.alias).filter(
        slug="majestuoso-rajasthan", hero_image_url=OLD_IMAGE
    ).update(hero_image_url=NEW_IMAGE)


def restore_image(apps, schema_editor):
    Tour = apps.get_model("tours", "Tour")
    Tour.objects.using(schema_editor.connection.alias).filter(
        slug="majestuoso-rajasthan", hero_image_url=NEW_IMAGE
    ).update(hero_image_url=OLD_IMAGE)


class Migration(migrations.Migration):
    dependencies = [("tours", "0003_rename_triangulo_dorado")]

    operations = [migrations.RunPython(update_image, restore_image)]
