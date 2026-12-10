"use client";

import { MessageCircle } from "lucide-react";
import type { Locale, WebsiteSettingsData } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl, logWhatsAppClick } from "@/lib/whatsapp";

interface FloatingWhatsAppProps {
  locale: Locale;
  settings: WebsiteSettingsData;
}

export function FloatingWhatsApp({ locale, settings }: FloatingWhatsAppProps) {
  const t = getMessages(locale);
  const url = buildWhatsAppUrl(settings, buildWhatsAppMessage(settings, { locale }));

  return (
    <>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.nav.whatsappCta}
        onClick={() => logWhatsAppClick(undefined, locale, "floating-button")}
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-lime hover:bg-ivory text-plum border border-plum px-5 py-3.5 rounded-full shadow-soft transition-transform hover:scale-105 font-semibold text-sm"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t border-plum/20 px-4 py-2.5 shadow-lg">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => logWhatsAppClick(undefined, locale, "mobile-sticky")}
          className="w-full flex items-center justify-center gap-2 bg-plum text-white py-3 rounded-full font-semibold text-sm shadow-sm"
        >
          <MessageCircle className="w-4 h-4 text-lime" />
          <span>{t.nav.whatsappCta}</span>
        </a>
      </div>
    </>
  );
}
