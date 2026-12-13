"use client";

import Link from "next/link";
import Image from "@/components/TravelImage";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { Locale, TourListItem, WebsiteSettingsData } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl, logWhatsAppClick } from "@/lib/whatsapp";

interface TourCardProps {
  tour: TourListItem;
  locale: Locale;
  settings: WebsiteSettingsData;
}

export function TourCard({ tour, locale, settings }: TourCardProps) {
  const t = getMessages(locale);
  const toursBase = locale === "es" ? `/${locale}/circuitos` : `/${locale}/tours`;
  const detailUrl = `${toursBase}/${tour.slug}`;

  const waUrl = buildWhatsAppUrl(
    settings,
    buildWhatsAppMessage(settings, {
      locale,
      tourName: tour.title,
      tourCode: tour.code,
      duration: tour.duration_label,
    })
  , locale);

  return (
    <article className="tour-card group">
      <Link href={detailUrl} className="tour-card-image" aria-label={`${tour.code} ${tour.duration_label}: ${tour.title}`}>
        <Image src={tour.image || "/images/himalaya.jpg"} alt={tour.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
        <span className="tour-code">{tour.code}</span>
        <span className="tour-duration"><Clock size={12} />{tour.duration_label}</span>
      </Link>
      <div className="tour-card-body">
        <p className="flex items-start gap-1.5 text-[9px] uppercase tracking-wider text-muted font-semibold mb-3"><MapPin size={12} className="shrink-0" /><span>{tour.destinations_summary}</span></p>
        <h3><Link href={detailUrl}>{tour.title}</Link></h3>
        <p className="text-xs text-muted leading-relaxed mt-4 mb-5 line-clamp-3">{tour.short_description}</p>
        {tour.highlights.length > 0 && <ul className="flex flex-wrap gap-1.5 mb-6">{tour.highlights.slice(0, 2).map((hl) => <li key={hl} className="text-[9px] border border-plum/15 rounded-full px-2.5 py-1 max-w-full truncate">{hl}</li>)}</ul>}
        <div className="tour-card-actions">
          <Link href={detailUrl} className="inline-flex items-center gap-2">{t.tours.viewDetails}<ArrowUpRight size={16} /></Link>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" data-tour-slug={tour.slug} data-inquiry-source="tour-card" onClick={() => { if (waUrl.startsWith("https://wa.me/")) logWhatsAppClick(tour.slug, locale, "tour-card"); }} className="inline-flex items-center gap-2 bg-plum text-ivory rounded-full px-3 py-2.5" aria-label={`${t.mobile.inquire}: ${tour.title}`}><WhatsAppIcon className="w-4 h-4 shrink-0" /><span>{t.mobile.inquire}</span></a>
        </div>
      </div>
    </article>
  );
}
