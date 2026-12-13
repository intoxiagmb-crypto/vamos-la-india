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
  const { locale, tourName, tourCode, duration, travelDate, travelers, selectedAddons, customerName, customerMessage } =
    payload;

  if (!tourName) {
    const base =
      locale === "hi"
        ? settings.general_message_hi
        : locale === "en"
        ? settings.general_message_en
        : settings.general_message_es;
    const extras: string[] = [base];
    if (customerName) {
      extras.push(
        locale === "hi"
          ? `नाम: ${customerName}`
          : locale === "en"
          ? `Name: ${customerName}`
          : `Nombre: ${customerName}`
      );
    }
    if (travelDate) {
      extras.push(
        locale === "hi"
          ? `यात्रा की तारीख: ${travelDate}`
          : locale === "en"
          ? `Estimated Date: ${travelDate}`
          : `Fecha estimada: ${travelDate}`
      );
    }
    if (travelers) {
      extras.push(
        locale === "hi"
          ? `यात्रियों की संख्या: ${travelers}`
          : locale === "en"
          ? `Travelers: ${travelers}`
          : `Viajeros: ${travelers}`
      );
    }
    if (customerMessage) {
      extras.push(
        locale === "hi"
          ? `संदेश: ${customerMessage}`
          : locale === "en"
          ? `Message: ${customerMessage}`
          : `Mensaje: ${customerMessage}`
      );
    }
    return extras.join("\n");
  }

  const template =
    locale === "hi"
      ? settings.whatsapp_template_hi
      : locale === "en"
      ? settings.whatsapp_template_en
      : settings.whatsapp_template_es;

  const addonsText =
    selectedAddons && selectedAddons.length > 0
      ? selectedAddons.join(", ")
      : locale === "hi"
      ? "कोई नहीं"
      : locale === "en"
      ? "None selected"
      : "Ninguna seleccionada";

  const dateText =
    travelDate ||
    (locale === "hi"
      ? "लचीली / अभी तय नहीं"
      : locale === "en"
      ? "Flexible / To be decided"
      : "Flexible / Por definir");
  const travelersText =
    travelers ||
    (locale === "hi"
      ? "पुष्टि की जानी है"
      : locale === "en"
      ? "To be confirmed"
      : "Por confirmar");

  let msg = template
    .replace("[TOUR_NAME]", tourCode ? `${tourName} (${tourCode})` : tourName)
    .replace("[DURATION]", duration || "")
    .replace("[TRAVEL_DATE]", dateText)
    .replace("[TRAVELERS]", travelersText)
    .replace("[SELECTED_ADDONS]", addonsText);

  if (customerName) {
    msg += `\n${locale === "hi" ? "नाम" : locale === "en" ? "Name" : "Nombre"}: ${customerName}`;
  }
  if (customerMessage) {
    msg += `\n${locale === "hi" ? "अतिरिक्त संदेश" : locale === "en" ? "Comments" : "Comentarios"}: ${customerMessage}`;
  }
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
  try {
    const base = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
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
