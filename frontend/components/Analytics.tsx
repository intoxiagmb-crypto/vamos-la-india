"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/types";

const consentKey = "vamos-analytics-consent";
const copy = {
  es: ["¿Permites las cookies de análisis para medir visitas y consultas?", "Permitir", "Rechazar", "Preferencias de análisis"],
  en: ["Allow analytics cookies to measure visits and enquiries?", "Allow", "Decline", "Analytics preferences"],
  hi: ["विज़िट और पूछताछ मापने के लिए एनालिटिक्स कुकी की अनुमति दें?", "अनुमति दें", "अस्वीकार करें", "एनालिटिक्स प्राथमिकताएँ"],
};

export function Analytics({ measurementId, locale }: { measurementId: string; locale: Locale }) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);
  const [preferences, setPreferences] = useState(false);
  const previous = useRef("");
  const t = copy[locale];

  useEffect(() => {
    try {
      const saved = localStorage.getItem(consentKey);
      setConsent(saved === null ? null : saved === "granted");
    } catch { setConsent(null); }
  }, []);

  function choose(allowed: boolean) {
    try { localStorage.setItem(consentKey, allowed ? "granted" : "denied"); } catch { /* storage may be disabled */ }
    window.vamosAnalyticsAllowed = allowed;
    window.gtag?.("consent", "update", { analytics_storage: allowed ? "granted" : "denied" });
    setConsent(allowed);
    setPreferences(false);
    if (!allowed) previous.current = "";
  }

  useEffect(() => {
    window.vamosAnalyticsAllowed = consent === true;
    if (!ready || !consent) return;
    const location = `${window.location.origin}${pathname}`;
    if (previous.current === location) return;
    let referrer = previous.current;
    if (!referrer && document.referrer) {
      try { referrer = new URL(document.referrer).origin; } catch { /* invalid referrer */ }
    }
    // Remove query strings/fragments before any measurement; WhatsApp text is never a parameter.
    window.gtag?.("set", { page_location: location, page_referrer: referrer });
    trackEvent("page_view", { language: locale, page_path: pathname, page_location: location, page_referrer: referrer });
    previous.current = location;
  }, [consent, ready, pathname, locale]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor || event.defaultPrevented) return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.protocol !== "https:" || url.hostname !== "wa.me" || !/^\/[1-9]\d{6,14}$/.test(url.pathname)) return;
      const match = pathname.match(/^\/(?:es|en|hi)\/(?:circuitos|tours)\/([a-z0-9-]+)$/);
      const tour_slug = anchor.dataset.tourSlug || match?.[1];
      const source = anchor.dataset.inquirySource || "inline-link";
      trackEvent("whatsapp_click", { language: locale, source, tour_slug });
      if (tour_slug) trackEvent("tour_enquiry", { language: locale, source, tour_slug });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [locale, pathname]);

  return <>
    {consent && <Script id="vamos-ga" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" onReady={() => {
      window.dataLayer = window.dataLayer || [];
      // gtag uses the documented Arguments queue format, not a custom event object.
      // eslint-disable-next-line prefer-rest-params
      window.gtag = window.gtag || function () { window.dataLayer!.push(arguments); };
      window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      window.gtag("js", new Date());
      window.gtag("config", measurementId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        page_location: `${window.location.origin}${pathname}`, page_referrer: document.referrer ? new URL(document.referrer).origin : "" });
      setReady(true);
    }} />}
    <aside className="travel-container pt-4 pb-28 md:pb-4 text-sm" aria-label={t[3]}>
      {consent === null || preferences ? <div className="paper-panel flex flex-wrap items-center gap-4">
        <p>{t[0]}</p>
        <button type="button" className="underline" onClick={() => choose(true)}>{t[1]}</button>
        <button type="button" className="underline" onClick={() => choose(false)}>{t[2]}</button>
      </div> : <button type="button" className="underline" onClick={() => setPreferences(true)}>{t[3]}</button>}
    </aside>
  </>;
}
