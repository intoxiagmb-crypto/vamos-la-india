import type { DestinationItem, Locale, TourDetailItem, TourListItem, WebsiteSettingsData } from "../types";
import { pagePath, type PageKey } from "../routes";
import { absoluteUrl, BRAND } from "./config";
import { pageCopy } from "./copy";

export const organizationId = absoluteUrl("/#organization");
export const websiteId = absoluteUrl("/#website");
const httpUrl = (value: string) => /^https?:\/\//i.test(value);

export function organizationSchema(settings: WebsiteSettingsData) {
  const social = [settings.instagram_url, settings.facebook_url, settings.youtube_url].filter(httpUrl);
  const phone = settings.whatsapp_full_number?.replace(/\D/g, "");
  return {
    "@context": "https://schema.org", "@type": "TravelAgency", "@id": organizationId,
    name: settings.brand_name || BRAND, url: absoluteUrl("/es"),
    logo: absoluteUrl(settings.logo_url || "/images/vamos-logo-transparent.png"),
    description: "Delhi-based tour operator offering cultural journeys in India and Nepal.",
    areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Country", name: "Nepal" }],
    address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN",
      ...(settings.office_address ? { streetAddress: settings.office_address } : {}) },
    ...(settings.email ? { email: settings.email } : {}),
    ...(phone ? { telephone: `+${phone}`, contactPoint: { "@type": "ContactPoint", telephone: `+${phone}`, contactType: "travel enquiries" } } : {}),
    ...(social.length ? { sameAs: social } : {}),
  };
}

export function websiteSchema() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": websiteId,
    name: BRAND, url: absoluteUrl("/es"), inLanguage: ["es", "en", "hi"], publisher: { "@id": organizationId } };
}

export function webPageSchema(locale: Locale, page: PageKey, type = "WebPage") {
  const url = absoluteUrl(pagePath(locale, page));
  return { "@context": "https://schema.org", "@type": type, "@id": `${url}#webpage`, url,
    name: pageCopy[locale][page][0], description: pageCopy[locale][page][1], inLanguage: locale,
    isPartOf: { "@id": websiteId }, about: { "@id": organizationId } };
}

export function tourSchema(tour: TourDetailItem, locale: Locale) {
  const url = absoluteUrl(pagePath(locale, "tours", tour.slug));
  return { "@context": "https://schema.org", "@type": "TouristTrip", "@id": `${url}#trip`,
    name: tour.title, identifier: tour.code, url, description: tour.short_description,
    ...(tour.image ? { image: absoluteUrl(tour.image) } : {}),
    provider: { "@id": organizationId },
    ...(tour.itinerary_days[0]?.start_destination ? { tripOrigin: { "@type": "Place", name: tour.itinerary_days[0].start_destination } } : {}),
    itinerary: { "@type": "ItemList", numberOfItems: tour.itinerary_days.length,
      itemListElement: tour.itinerary_days.map((day) => ({ "@type": "ListItem", position: day.day_number,
        name: day.title, description: day.description,
        item: { "@type": "Place", name: day.end_destination || day.title } })) },
  };
}

export function destinationSchema(destination: DestinationItem, locale: Locale) {
  return { "@context": "https://schema.org", "@type": "TouristDestination",
    "@id": `${absoluteUrl(pagePath(locale, "destinations", destination.slug))}#destination`,
    url: absoluteUrl(pagePath(locale, "destinations", destination.slug)),
    name: destination.name, description: destination.description,
    ...(destination.image ? { image: absoluteUrl(destination.image) } : {}),
    containedInPlace: { "@type": "Country", name: destination.country },
    ...(httpUrl(destination.map_url) ? { hasMap: destination.map_url } : {}),
  };
}

export function tourListSchema(tours: TourListItem[], locale: Locale) {
  return { "@context": "https://schema.org", "@type": "ItemList", numberOfItems: tours.length,
    itemListElement: tours.map((tour, index) => ({ "@type": "ListItem", position: index + 1,
      name: tour.title, url: absoluteUrl(pagePath(locale, "tours", tour.slug)) })) };
}
