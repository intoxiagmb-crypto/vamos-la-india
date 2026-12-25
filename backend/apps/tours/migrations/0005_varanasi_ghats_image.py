from django.db import migrations


OLD_PHOTO = "photo-1570168007204-dfb528c6958f"
# Ganga Mahal Ghat, Varanasi, by Varsha Prakash (Unsplash License).
# https://unsplash.com/photos/4Iwb-cu8YSo
NEW_PHOTO = "photo-1752733904509-1d2b7a2bfb3b"


def replace_photo(apps, schema_editor, old, new):
    records = (
        ("tours", "Tour", "hero_image_url", {"slug": "triangulo-de-oro-varanasi"}),
        ("destinations", "Destination", "hero_image_url", {"slug": "varanasi"}),
        ("gallery", "GalleryImage", "image_url", {"destination__slug": "varanasi"}),
    )
    for app, model, field, filters in records:
        Model = apps.get_model(app, model)
        manager = Model.objects.using(schema_editor.connection.alias)
        for record in manager.filter(**filters, **{f"{field}__contains": old}).iterator():
            manager.filter(pk=record.pk).update(
                **{field: getattr(record, field).replace(old, new)}
            )


def update_image(apps, schema_editor):
    replace_photo(apps, schema_editor, OLD_PHOTO, NEW_PHOTO)


def restore_image(apps, schema_editor):
    replace_photo(apps, schema_editor, NEW_PHOTO, OLD_PHOTO)


class Migration(migrations.Migration):
    dependencies = [
        ("tours", "0004_rajasthan_camel_safari_image"),
        ("destinations", "0002_alter_destinationtranslation_language"),
        ("gallery", "0001_initial"),
    ]

    operations = [migrations.RunPython(update_image, restore_image)]
