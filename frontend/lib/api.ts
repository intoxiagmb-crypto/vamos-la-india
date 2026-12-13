import { regionDestinations, regionMembers } from "./seo/regions";
import type {
  AddonItem,
  DestinationItem,
  FAQItem,
  GalleryItem,
  Locale,
  TestimonialItem,
  TourDetailItem,
  TourListItem,
  WebsiteSettingsData,
} from "./types";
import { fallbackLocales } from "./seo/translation-availability";
import fallbackJson from "./fallback-data.json";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

type FallbackLocaleData = {
  tours: TourListItem[];
  tourDetails: Record<string, TourDetailItem>;
  destinations: DestinationItem[];
  addons: AddonItem[];
  faqs: FAQItem[];
  gallery: GalleryItem[];
};

const fallbackMap = fallbackJson as unknown as Record<Locale, FallbackLocaleData>;

function getFallback(locale: Locale): FallbackLocaleData {
  const data = fallbackMap[locale] || fallbackMap.es;
  return { ...data,
    tours: data.tours.map((tour) => ({ ...tour, available_locales: fallbackLocales(fallbackMap, "tourDetails", tour.slug) })),
    tourDetails: Object.fromEntries(Object.entries(data.tourDetails).map(([slug, tour]) => [slug, { ...tour, available_locales: fallbackLocales(fallbackMap, "tourDetails", slug) }])),
    destinations: data.destinations.map((destination) => ({ ...destination, available_locales: fallbackLocales(fallbackMap, "destinations", destination.slug) })),
  };
}

async function fetchJson<T>(path: string, fallback: T, missing: T = fallback): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    });
    if (res.status === 404 || res.status === 410) return missing;
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export async function getTours(
  locale: Locale,
  params?: Record<string, string>
): Promise<TourListItem[]> {
  if (params?.destination && regionMembers[params.destination]) {
    const members = regionMembers[params.destination];
    const rest = { ...params }; delete rest.destination;
    return (await getTours(locale, rest)).filter((tour) => tour.destinations.some((destination) => members.includes(destination.slug)));
  }
  const qs = new URLSearchParams({ language: locale, ...(params || {}) });
  let fb = getFallback(locale).tours;
  if (params?.destination) {
    fb = fb.filter((t) =>
      t.destinations.some((d) => d.slug === params.destination)
    );
  }
  return fetchJson<TourListItem[]>(`/tours/?${qs.toString()}`, fb, []);
}

export async function getTourDetail(
  slug: string,
  locale: Locale
): Promise<TourDetailItem | null> {
  const fb = getFallback(locale).tourDetails[slug] || null;
  return fetchJson<TourDetailItem | null>(
    `/tours/${encodeURIComponent(slug)}/?language=${locale}`,
    fb, null
  );
}

export async function getDestinations(locale: Locale): Promise<DestinationItem[]> {
  const items = await fetchJson<DestinationItem[]>(
    `/destinations/?language=${locale}`,
    getFallback(locale).destinations, []
  );
  return [...items, ...regionDestinations(locale).filter((region) => !items.some((item) => item.slug === region.slug))];
}

export async function getDestinationDetail(
  slug: string,
  locale: Locale
): Promise<DestinationItem | null> {
  const region = regionDestinations(locale).find((item) => item.slug === slug);
  if (region) return region;
  const fb =
    getFallback(locale).destinations.find((d) => d.slug === slug) || null;
  return fetchJson<DestinationItem | null>(
    `/destinations/${encodeURIComponent(slug)}/?language=${locale}`,
    fb, null
  );
}

export async function getAddons(locale: Locale): Promise<AddonItem[]> {
  return fetchJson<AddonItem[]>(
    `/addons/?language=${locale}`,
    getFallback(locale).addons
  );
}

export async function getFaqs(locale: Locale): Promise<FAQItem[]> {
  return fetchJson<FAQItem[]>(
    `/faqs/?language=${locale}`,
    getFallback(locale).faqs
  );
}

export async function getGallery(locale: Locale): Promise<GalleryItem[]> {
  return fetchJson<GalleryItem[]>(
    `/gallery/?language=${locale}`,
    getFallback(locale).gallery
  );
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  return fetchJson<TestimonialItem[]>(`/testimonials/`, []);
}

export async function getSettings(): Promise<WebsiteSettingsData> {
  return fetchJson<WebsiteSettingsData>(`/settings/`, {
    brand_name: "Vamos a La India",
    logo_url: "",
    favicon_url: "",
    whatsapp_country_code: "91",
    whatsapp_number: "",
    whatsapp_full_number: "",
    email: "",
    office_address: "",
    default_language: "es",
    whatsapp_template_es:
      "Hola, estoy interesado en este paquete de viaje.\n\nPaquete: [TOUR_NAME]\nDuración: [DURATION]\nFecha de viaje: [TRAVEL_DATE]\nNúmero de viajeros: [TRAVELERS]\nExperiencias adicionales: [SELECTED_ADDONS]\n\nMe gustaría recibir más información y un presupuesto personalizado.\n\nGracias.",
    whatsapp_template_hi:
      "नमस्ते, मुझे इस ट्रैवल पैकेज में रुचि है।\n\nपैकेज: [TOUR_NAME]\nअवधि: [DURATION]\nयात्रा की तारीख: [TRAVEL_DATE]\nयात्रियों की संख्या: [TRAVELERS]\nअतिरिक्त अनुभव: [SELECTED_ADDONS]\n\nकृपया मुझे अधिक जानकारी और कस्टम कोटेशन भेजें।\n\nधन्यवाद।",
    whatsapp_template_en:
      "Hello, I am interested in this travel package.\n\nPackage: [TOUR_NAME]\nDuration: [DURATION]\nTravel Date: [TRAVEL_DATE]\nTravelers: [TRAVELERS]\nAdditional Experiences: [SELECTED_ADDONS]\n\nI would like to receive more information and a customized quote.\n\nThank you.",
    general_message_es:
      "Hola, me gustaría recibir información sobre sus viajes culturales por India y Nepal.",
    general_message_hi:
      "नमस्ते, मुझे भारत और नेपाल की सांस्कृतिक यात्राओं के बारे में जानकारी चाहिए।",
    general_message_en:
      "Hello, I would like to receive information about your cultural tours in India and Nepal.",
    google_analytics_id: "",
    instagram_url: "",
    facebook_url: "",
    youtube_url: "",
  });
}
