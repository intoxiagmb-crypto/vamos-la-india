import type { Locale } from "./types";

export type AnalyticsEvent = "page_view" | "whatsapp_click" | "contact_form_submit" | "tour_enquiry";
type EventParameters = { language: Locale; source?: string; tour_slug?: string; page_path?: string; page_location?: string; page_referrer?: string };
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    vamosAnalyticsAllowed?: boolean;
  }
}

/** Deliberately no customer values, message text, phone, email, outbound URL or purchase events. */
export function trackEvent(name: AnalyticsEvent, parameters: EventParameters) {
  if (typeof window === "undefined" || !window.vamosAnalyticsAllowed || !window.gtag) return;
  const { language, source, tour_slug, page_path, page_location, page_referrer } = parameters;
  window.gtag("event", name, {
    language,
    ...(source && /^[a-z-]{1,40}$/.test(source) ? { source } : {}),
    ...(tour_slug && /^[a-z0-9-]{1,140}$/.test(tour_slug) ? { tour_slug } : {}),
    ...(page_path ? { page_path } : {}),
    ...(page_location ? { page_location } : {}),
    ...(page_referrer ? { page_referrer } : {}),
    transport_type: "beacon",
  });
}
