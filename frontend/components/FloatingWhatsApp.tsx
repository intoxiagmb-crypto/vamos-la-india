"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale, WebsiteSettingsData } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl, logWhatsAppClick } from "@/lib/whatsapp";

interface FloatingWhatsAppProps {
  locale: Locale;
  settings: WebsiteSettingsData;
}

export function FloatingWhatsApp({ locale, settings }: FloatingWhatsAppProps) {
  const t = getMessages(locale);
  const url = buildWhatsAppUrl(settings, buildWhatsAppMessage(settings, { locale }), locale);

  return (
    <>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.nav.whatsappCta}
        onClick={() => { if (url.startsWith("https://wa.me/")) logWhatsAppClick(undefined, locale, "floating-button"); }}
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-lime hover:bg-ivory text-plum border border-plum px-5 py-3.5 rounded-full shadow-soft transition-transform hover:scale-105 font-semibold text-sm"
      >
        <WhatsAppIcon className="w-6 h-6 shrink-0" />
        <span>WhatsApp</span>
      </a>

      <div className="mobile-contact-bar">
        <Link href={locale === "es" ? `/${locale}/contacto` : `/${locale}/contact`} className="mobile-plan-trip">
          <span>{t.mobile.planTrip}</span><ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => { if (url.startsWith("https://wa.me/")) logWhatsAppClick(undefined, locale, "mobile-sticky"); }}
          className="mobile-whatsapp"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span>{t.mobile.whatsapp}</span>
        </a>
      </div>
    </>
  );
}
