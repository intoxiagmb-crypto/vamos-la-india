from types import SimpleNamespace
from django.test import SimpleTestCase
from .translation_availability import prose_available


class TranslationAvailabilityTests(SimpleTestCase):
    def test_copied_source_prose_is_not_english(self):
        rows = [SimpleNamespace(language="es", description="Texto original", history="Historia"),
                SimpleNamespace(language="en", description="Original text", history="Historia")]
        self.assertFalse(prose_available(rows, "en", ("description",), ("history",)))
        self.assertTrue(prose_available(rows, "es", ("description",), ("history",)))

    def test_missing_translation_is_not_advertised(self):
        rows = [SimpleNamespace(language="es", description="Texto")]
        self.assertFalse(prose_available(rows, "hi", ("description",)))

    def test_translated_prose_is_available(self):
        rows = [SimpleNamespace(language="es", description="Texto", history=""),
                SimpleNamespace(language="hi", description="जानकारी", history="")]
        self.assertTrue(prose_available(rows, "hi", ("description",), ("history",)))

    def test_shared_neutral_marker_is_not_untranslated_prose(self):
        rows = [SimpleNamespace(language="es", description="Texto", accommodation="—"),
                SimpleNamespace(language="en", description="Text", accommodation="—")]
        self.assertTrue(prose_available(rows, "en", ("description",), ("accommodation",)))
