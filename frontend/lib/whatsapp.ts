import type { Locale, WebsiteSettingsData } from "./types";

export interface WhatsAppInquiryPayload {
  locale: Locale;
  tourName?: string;
  tourCode?: string;
  duration?: string;
  travelDate?: string;
  travelers?: string;
  selectedAddons?: string[];
  customerName?: string;
  customerMessage?: string;
}

export function buildWhatsAppMessage(
  settings: WebsiteSettingsData,
  payload: WhatsAppInquiryPayload
): string {
  const { tourName, tourCode, duration, travelDate, travelers, selectedAddons, customerName, customerMessage } = payload;

  // All agency enquiries use Spanish, independently of the browsing language.
  if (!tourName) {
    const extras: string[] = [settings.general_message_es];
    if (customerName) extras.push(`Nombre: ${customerName}`);
    if (travelDate) extras.push(`Fecha estimada: ${travelDate}`);
    if (travelers) extras.push(`Viajeros: ${travelers}`);
    if (customerMessage) extras.push(`Mensaje: ${customerMessage}`);
    return extras.join("\n");
  }

  const replacements: Record<string, string> = {
    "[TOUR_NAME]": tourCode ? `${tourName} (${tourCode})` : tourName,
    "[DURATION]": duration || "",
    "[TRAVEL_DATE]": travelDate || "Flexible / Por definir",
    "[TRAVELERS]": travelers || "Por confirmar",
    "[SELECTED_ADDONS]": selectedAddons?.length ? selectedAddons.join(", ") : "Ninguna seleccionada",
  };
  let msg = settings.whatsapp_template_es.replace(
    /\[(?:TOUR_NAME|DURATION|TRAVEL_DATE|TRAVELERS|SELECTED_ADDONS)\]/g,
    (placeholder) => replacements[placeholder]
  );
  if (customerName) msg += `\nNombre: ${customerName}`;
  if (customerMessage) msg += `\nComentarios: ${customerMessage}`;
  return msg;
}

export function buildWhatsAppUrl(
  settings: WebsiteSettingsData,
  message: string,
  locale: Locale = "es"
): string {
  const local = (settings.whatsapp_number || "").replace(/\D/g, "");
  const code = (settings.whatsapp_country_code || "").replace(/\D/g, "");
  const digits = settings.whatsapp_full_number?.replace(/\D/g, "") || (local && code && !local.startsWith(code) ? `${code}${local}` : local);
  const encoded = encodeURIComponent(message);
  if (!/^[1-9]\d{6,14}$/.test(digits)) {
    return locale === "es" ? "/es/contacto#contact" : `/${locale}/contact#contact`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export async function logWhatsAppClick(
  tourSlug?: string,
  locale: Locale = "es",
  sourcePage = "web"
) {
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base) return;
  try {
    await fetch(`${base}/whatsapp-clicks/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tour_slug: tourSlug || null,
        language: locale,
        source_page: sourcePage,
      }),
    });
  } catch {
    // Non-blocking analytics
  }
}
