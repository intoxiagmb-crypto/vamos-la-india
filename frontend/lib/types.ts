export type Locale = "es" | "hi" | "en";

export function parseLocale(raw?: string): Locale {
  if (raw === "hi") return "hi";
  if (raw === "en") return "en";
  return "es";
}

export interface DestinationItem {
  available_locales?: Locale[];
  id: number;
  slug: string;
  country: string;
  image: string;
  map_url: string;
  is_featured: boolean;
  display_order: number;
  name: string;
  tagline: string;
  description: string;
  history: string;
  attractions_summary: string;
  tours_count: number;
}

export interface ItineraryDayItem {
  id: number;
  day_number: number;
  title: string;
  description: string;
  activities: string;
  transportation: string;
  accommodation: string;
  meals: string;
  start_destination: string;
  end_destination: string;
  image: string;
}

export interface ServiceItem {
  code: string;
  name: string;
  description: string;
}

export interface AddonItem {
  id: number;
  code: string;
  category: string;
  name: string;
  description: string;
  image: string;
  price: string | null;
  currency: string;
  pricing_type: string;
  duration: string;
  is_available: boolean;
  is_recommended?: boolean;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  tour_slug?: string | null;
}

export interface GalleryItem {
  id: number;
  category: string;
  image: string;
  caption: string;
  alt: string;
  tour_slug: string | null;
  destination_slug: string | null;
}

export interface TestimonialItem {
  id: number;
  author_name: string;
  author_country: string;
  tour_slug: string | null;
  language: Locale;
  rating: number;
  quote: string;
  is_verified: boolean;
  created_at: string;
}

export interface TourListItem {
  available_locales?: Locale[];
  id: number;
  code: string;
  slug: string;
  slug_hi: string;
  nights: number;
  days: number;
  category: string;
  is_featured: boolean;
  display_order: number;
  image: string;
  title: string;
  subtitle: string;
  duration_label: string;
  destinations_summary: string;
  short_description: string;
  highlights: string[];
  destinations: { slug: string; name: string; country: string }[];
}

export interface TourDetailItem extends TourListItem {
  full_description: string;
  transport_info: string;
  accommodation_info: string;
  content_notes: string;
  itinerary_days: ItineraryDayItem[];
  included_services: ServiceItem[];
  excluded_services: ServiceItem[];
  addons: AddonItem[];
  destination_cards: DestinationItem[];
  gallery: GalleryItem[];
  faqs: FAQItem[];
}

export interface WebsiteSettingsData {
  brand_name: string;
  logo_url: string;
  favicon_url: string;
  whatsapp_country_code: string;
  whatsapp_number: string;
  whatsapp_full_number: string;
  email: string;
  office_address: string;
  default_language: Locale;
  whatsapp_template_es: string;
  whatsapp_template_hi: string;
  whatsapp_template_en: string;
  general_message_es: string;
  general_message_hi: string;
  general_message_en: string;
  google_analytics_id: string;
  instagram_url: string;
  facebook_url: string;
  youtube_url: string;
}
