import type { DestinationItem, Locale, TourDetailItem } from "../types";
import { locales } from "../routes";

type Catalogue = Record<Locale, { tourDetails: Record<string, TourDetailItem>; destinations: DestinationItem[] }>;
const cache = new WeakMap<Catalogue, Map<string, Locale[]>>();

/** Detect missing and copied source prose, not linguistic quality. Native editorial review is still required. */
function distinctProse(current: object, source: object, fields: string[]) {
  const a = current as Record<string, unknown>;
  const b = source as Record<string, unknown>;
  return fields.every((field) => !b[field] || !/\p{L}/u.test(String(b[field])) || (typeof a[field] === "string" && a[field] !== b[field] && a[field].trim()));
}

export function fallbackLocales(catalogue: Catalogue, kind: "tourDetails" | "destinations", slug: string): Locale[] {
  let memo = cache.get(catalogue);
  if (!memo) { memo = new Map(); cache.set(catalogue, memo); }
  const key = `${kind}/${slug}`;
  if (memo.has(key)) return memo.get(key)!;
  const result = locales.filter((locale) => {
    if (kind === "destinations") {
      const item = catalogue[locale].destinations.find((d) => d.slug === slug);
      const source = catalogue.es.destinations.find((d) => d.slug === slug);
      return !!item?.description && !!source && (locale === "es" || distinctProse(item, source, ["description", "history", "attractions_summary"]));
    }
    const item = catalogue[locale].tourDetails[slug];
    const source = catalogue.es.tourDetails[slug];
    if (!item?.full_description || !source || item.itinerary_days.length !== item.days) return false;
    if (locale === "es") return true;
    return distinctProse(item, source, ["short_description", "full_description", "transport_info", "accommodation_info", "content_notes"])
      && item.highlights.every((highlight) => !source.highlights.includes(highlight))
      && item.itinerary_days.every((day) => {
        const original = source.itinerary_days.find((d) => d.day_number === day.day_number);
        return original && distinctProse(day, original, ["description", "activities", "transportation", "accommodation"]);
      });
  });
  memo.set(key, result);
  return result;
}
