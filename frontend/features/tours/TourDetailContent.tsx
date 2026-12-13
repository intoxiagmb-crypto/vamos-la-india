import { TranslationNotice } from "@/components/TranslationNotice";
import { detailPageSchema } from "@/lib/seo/schema";
import { StructuredData } from "@/components/StructuredData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { tourSchema } from "@/lib/seo/schema";
import { pagePath } from "@/lib/routes";
import Image from "@/components/TravelImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Car,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { getFaqs, getSettings, getTourDetail } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ItineraryAccordion } from "@/components/ItineraryAccordion";
import { TourInquiryBuilder } from "@/components/TourInquiryBuilder";
import { GalleryGrid } from "@/components/GalleryGrid";
import { FaqAccordion } from "@/components/FaqAccordion";

export async function TourDetailContent({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const t = getMessages(locale);
  const [tour, settings, globalFaqs] = await Promise.all([
    getTourDetail(slug, locale),
    getSettings(),
    getFaqs(locale),
  ]);

  if (!tour) {
    notFound();
  }

  const toursBase = locale === "es" ? `/${locale}/circuitos` : `/${locale}/tours`;
  const destBase = locale === "es" ? `/${locale}/destinos` : `/${locale}/destinations`;
  const faqs = tour.faqs.length > 0 ? tour.faqs : globalFaqs;

  const quickWaUrl = buildWhatsAppUrl(
    settings,
    buildWhatsAppMessage(settings, {
      locale,
      tourName: tour.title,
      tourCode: tour.code,
      duration: tour.duration_label,
    })
  , locale);


  return (
    <div className="bg-ivory min-h-screen pb-20">
      <StructuredData data={detailPageSchema(locale, "tours", tour)} />
      <StructuredData data={tourSchema(tour, locale)} />

      {/* HERO */}
      <section className="page-hero detail-hero scallop-edge">
        <Image
          src={tour.image || "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1600&q=80"}
          alt={tour.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="landscape-shade" />
        <div className="page-hero-content w-full">
          <Link
            href={toursBase}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime hover:text-white mb-4 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.tourDetail.backToTours}</span>
          </Link>

          <div className="flex flex-wrap justify-center items-center gap-3 mb-5">
            <span className="px-3 py-1 rounded-full bg-plum text-white text-xs font-semibold inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-lime" />
              {tour.duration_label}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur text-ivory text-xs font-medium inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-lime" />
              {tour.destinations_summary}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight mb-2">
            {tour.title}
          </h1>
          {tour.subtitle && (
            <p className="page-hero-description">
              {tour.subtitle}
            </p>
          )}
        </div>
      </section>

      <TranslationNotice locale={locale} available={tour.available_locales || ["es"]} page="tours" slug={slug} />
      <Breadcrumbs locale={locale} items={[
        { name: t.nav.home, href: pagePath(locale) },
        { name: t.nav.tours, href: toursBase },
        { name: tour.title, href: pagePath(locale, "tours", tour.slug) },
      ]} />
      <div className="travel-container pt-16 space-y-14">
        {/* OVERVIEW + HIGHLIGHTS */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-xl p-6 sm:p-8 border border-plum/20 shadow-soft">
            <p className="text-base text-charcoal/90 leading-relaxed mb-6">
              {tour.full_description || tour.short_description}
            </p>

            {(tour.transport_info || tour.accommodation_info) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-ivory">
                {tour.transport_info && (
                  <div className="bg-ivory rounded-xl p-4">
                    <h3 className="font-serif font-bold text-sm text-plum flex items-center gap-2 mb-1.5">
                      <Car className="w-4 h-4 text-plum" />
                      {t.tourDetail.transportSection}
                    </h3>
                    <p className="text-xs text-charcoal/85 leading-relaxed">
                      {tour.transport_info}
                    </p>
                  </div>
                )}
                {tour.accommodation_info && (
                  <div className="bg-ivory rounded-xl p-4">
                    <h3 className="font-serif font-bold text-sm text-plum flex items-center gap-2 mb-1.5">
                      <Building2 className="w-4 h-4 text-plum" />
                      {t.tourDetail.accommodationSection}
                    </h3>
                    <p className="text-xs text-charcoal/85 leading-relaxed">
                      {tour.accommodation_info}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-sky rounded-xl p-6 sm:p-8 border border-plum/30 shadow-soft flex flex-col">
            <h2 className="font-serif text-xl font-bold text-charcoal mb-4">
              {t.tourDetail.highlights}
            </h2>
            <ul className="space-y-2.5 text-sm text-charcoal/90 mb-6 flex-1">
              {tour.highlights.map((hl, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-plum shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-plum hover:bg-plum-dark text-white py-3.5 px-5 rounded-full font-semibold text-sm transition shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-lime" />
              <span>{t.tours.inquireWhatsapp}</span>
            </a>
          </div>
        </section>

        {/* DAY-WISE ITINERARY */}
        <ItineraryAccordion days={tour.itinerary_days} locale={locale} />

        {/* INCLUDED / EXCLUDED */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-emerald-700/20 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-5 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-700" />
              <span>{t.tourDetail.included}</span>
            </h2>
            <ul className="space-y-3 text-sm text-charcoal/90">
              {tour.included_services.map((svc) => (
                <li key={svc.code} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{svc.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 sm:p-8 border border-plum/20 shadow-soft">
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-5 flex items-center gap-2">
              <XCircle className="w-6 h-6 text-plum" />
              <span>{t.tourDetail.excluded}</span>
            </h2>
            <ul className="space-y-3 text-sm text-charcoal/90">
              {tour.excluded_services.map((svc) => (
                <li key={svc.code} className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-plum shrink-0 mt-0.5" />
                  <span>{svc.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* OPTIONAL ADD-ONS + WHATSAPP INQUIRY BUILDER */}
        <TourInquiryBuilder tour={tour} locale={locale} settings={settings} />

        {/* RELATED DESTINATIONS */}
        {tour.destination_cards.length > 0 && (
          <section>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-6">
              {t.tourDetail.relatedDestinations}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {tour.destination_cards.map((dest) => (
                <Link
                  key={dest.slug}
                  href={`${destBase}/${dest.slug}`}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-charcoal shadow-sm"
                >
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="font-serif text-base font-bold">{dest.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* GALLERY */}
        {tour.gallery.length > 0 && (
          <section>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-6">
              {t.tourDetail.galleryTitle}
            </h2>
            <GalleryGrid images={tour.gallery} locale={locale} showFilters={false} />
          </section>
        )}

        {/* FAQS */}
        {faqs.length > 0 && (
          <section>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-6">
              {t.tourDetail.faqsTitle}
            </h2>
            <FaqAccordion faqs={faqs} />
          </section>
        )}
      </div>
    </div>
  );
}
