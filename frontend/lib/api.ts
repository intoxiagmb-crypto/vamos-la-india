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

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      next: { revalidate: 30 },
    });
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
  const qs = new URLSearchParams({ language: locale, ...(params || {}) });
  return fetchJson<TourListItem[]>(`/tours/?${qs.toString()}`, []);
}

export async function getTourDetail(
  slug: string,
  locale: Locale
): Promise<TourDetailItem | null> {
  return fetchJson<TourDetailItem | null>(
    `/tours/${encodeURIComponent(slug)}/?language=${locale}`,
    null
  );
}

export async function getDestinations(locale: Locale): Promise<DestinationItem[]> {
  return fetchJson<DestinationItem[]>(`/destinations/?language=${locale}`, []);
}

export async function getDestinationDetail(
  slug: string,
  locale: Locale
): Promise<DestinationItem | null> {
  return fetchJson<DestinationItem | null>(
    `/destinations/${encodeURIComponent(slug)}/?language=${locale}`,
    null
  );
}

export async function getAddons(locale: Locale): Promise<AddonItem[]> {
  return fetchJson<AddonItem[]>(`/addons/?language=${locale}`, []);
}

export async function getFaqs(locale: Locale): Promise<FAQItem[]> {
  return fetchJson<FAQItem[]>(`/faqs/?language=${locale}`, []);
}

export async function getGallery(locale: Locale): Promise<GalleryItem[]> {
  return fetchJson<GalleryItem[]>(`/gallery/?language=${locale}`, []);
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
