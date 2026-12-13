import { TranslationNotice } from "@/components/TranslationNotice";
import { detailPageSchema } from "@/lib/seo/schema";
import { StructuredData } from "@/components/StructuredData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { destinationSchema } from "@/lib/seo/schema";
import { pagePath } from "@/lib/routes";
import Link from "next/link";
import { regionMembers } from "@/lib/seo/regions";
import Image from "@/components/TravelImage";
import { notFound } from "next/navigation";
import { ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { getDestinationDetail, getDestinations, getSettings, getTours } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { TourCard } from "@/components/TourCard";

export async function DestinationDetailContent({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const t = getMessages(locale);
  const [dest, tours, settings, destinations] = await Promise.all([
    getDestinationDetail(slug, locale),
    getTours(locale, { destination: slug }),
    getSettings(),
    getDestinations(locale),
  ]);

  if (!dest) notFound();

  const waUrl = buildWhatsAppUrl(
    settings,
    buildWhatsAppMessage(settings, {
      locale,
      customerMessage: `${dest.name} (${dest.country})`,
    })
  , locale);

  return (
    <div className="bg-ivory min-h-screen pb-20">
      <StructuredData data={detailPageSchema(locale, "destinations", dest)} />
      <StructuredData data={destinationSchema(dest, locale)} />
      <section className="page-hero detail-hero scallop-edge">
        <Image
          src={dest.image}
          alt={dest.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="landscape-shade" />
        <div className="page-hero-content w-full">
          <span className="text-xs uppercase tracking-[0.22em] text-lime font-semibold block mb-2">
            {dest.country}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-2">
            {dest.name}
          </h1>
          {dest.tagline && (
            <p className="page-hero-description">{dest.tagline}</p>
          )}
        </div>
      </section>

      <TranslationNotice locale={locale} available={dest.available_locales || ["es"]} page="destinations" slug={slug} />
      <Breadcrumbs locale={locale} items={[
        { name: t.nav.home, href: pagePath(locale) },
        { name: t.nav.destinations, href: pagePath(locale, "destinations") },
        { name: dest.name, href: pagePath(locale, "destinations", dest.slug) },
      ]} />
      <div className="travel-container pt-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-xl p-6 sm:p-8 border border-plum/20 shadow-soft space-y-5">
            <p className="text-base text-charcoal/90 leading-relaxed">
              {dest.description}
            </p>
            {dest.history && (
              <div>
                <h2 className="font-serif text-xl font-bold text-plum mb-2">
                  {t.destinations.history}
                </h2>
                <p className="text-sm text-muted leading-relaxed">{dest.history}</p>
              </div>
            )}
            {dest.attractions_summary && (
              <div>
                <h2 className="font-serif text-xl font-bold text-plum mb-2">
                  {t.destinations.attractions}
                </h2>
                <p className="text-sm text-charcoal/85 leading-relaxed">
                  {dest.attractions_summary}
                </p>
              </div>
            )}
          </div>

          <div className="bg-petal rounded-xl p-6 border border-plum/30 shadow-soft flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-charcoal mb-3">
                {dest.name}
              </h3>
              <p className="text-sm text-muted mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-plum" />
                <span>
                  {tours.length} {t.destinations.toursCount}
                </span>
              </p>
              {dest.map_url && (
                <a
                  href={dest.map_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum hover:text-plum transition"
                >
                  <span>{t.destinations.openMap}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-plum hover:bg-plum-dark text-white py-3.5 px-5 rounded-full font-semibold text-sm transition"
            >
              <MessageCircle className="w-4 h-4 text-lime" />
              <span>{t.nav.whatsappCta}</span>
            </a>
          </div>
        </div>

        <nav aria-label={t.nav.destinations} className="paper-panel flex flex-wrap gap-4">
          {destinations.filter((item) => regionMembers[slug]?.includes(item.slug) || regionMembers[item.slug]?.includes(slug)).map((item) => <Link className="underline" key={item.slug} href={pagePath(locale, "destinations", item.slug)}>{item.name}</Link>)}
          <Link className="underline" href={pagePath(locale, "guide")}>{locale === "hi" ? "यात्रा की तैयारी" : locale === "es" ? "Prepara tu viaje" : "Plan your trip"}</Link>
        </nav>
        {tours.length > 0 && (
          <section>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-6">
              {t.destinations.relatedTours}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {tours.map((tour) => (
                <TourCard
                  key={tour.slug}
                  tour={tour}
                  locale={locale}
                  settings={settings}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
