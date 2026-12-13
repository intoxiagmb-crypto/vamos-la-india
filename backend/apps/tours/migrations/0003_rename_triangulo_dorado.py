from django.db import migrations


def rename_packages(apps, schema_editor):
    TourTranslation = apps.get_model("tours", "TourTranslation")
    fields = ("title", "subtitle", "short_description", "full_description")
    translations = TourTranslation.objects.using(schema_editor.connection.alias)
    for translation in translations.filter(language="es").iterator():
        changed = []
        for field in fields:
            value = getattr(translation, field)
            updated = value.replace("Triángulo de Oro", "Tríangulo Dorado")
            if updated != value:
                setattr(translation, field, updated)
                changed.append(field)
        if changed:
            translation.save(using=schema_editor.connection.alias, update_fields=changed)


class Migration(migrations.Migration):
    dependencies = [
        ("tours", "0002_alter_servicetranslation_language_and_more"),
    ]

    operations = [migrations.RunPython(rename_packages, migrations.RunPython.noop)]
