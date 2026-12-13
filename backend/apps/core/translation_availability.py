"""Conservative search eligibility; copied source prose is not a translation."""
LANGUAGES = ("es", "en", "hi")


def prose_available(translations, language, required, optional=()):
    by_language = {item.language: item for item in translations}
    current = by_language.get(language)
    source = by_language.get("es")
    if current is None or not all(getattr(current, field, "").strip() for field in required):
        return False
    if language == "es":
        return True
    if source is None:
        return False
    for field in (*required, *optional):
        original = getattr(source, field, "").strip()
        translated = getattr(current, field, "").strip()
        if any(char.isalpha() for char in original) and (not translated or original == translated):
            return False
    return True


def destination_locales(destination):
    translations = list(destination.translations.all())
    return [language for language in LANGUAGES if prose_available(
        translations, language, ("description",), ("history", "attractions_summary")
    )]


def tour_locales(tour):
    translations = list(tour.translations.all())
    days = [day for day in tour.itinerary_days.all() if not day.is_deleted]
    if len(days) != tour.days:
        return []
    highlights = list(tour.highlights.all())
    spanish_highlights = {item.text for item in highlights if item.language == "es"}
    return [language for language in LANGUAGES if
        prose_available(translations, language, ("short_description", "full_description"),
                        ("transport_info", "accommodation_info", "content_notes"))
        and (language == "es" or not any(item.text in spanish_highlights for item in highlights if item.language == language))
        and all(prose_available(day.translations.all(), language, ("description",),
                                ("activities", "transportation", "accommodation")) for day in days)]
