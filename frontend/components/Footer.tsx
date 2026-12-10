import Link from "next/link";
import { ArrowUpRight, Compass, Mail, MapPin, MessageCircle } from "lucide-react";
import type { DestinationItem, Locale, TourListItem, WebsiteSettingsData } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface FooterProps {
  locale: Locale;
  settings: WebsiteSettingsData;
  tours: TourListItem[];
  destinations: DestinationItem[];
}

export function Footer({ locale, settings, tours, destinations }: FooterProps) {
  const t = getMessages(locale);
  const base = `/${locale}`;
  const toursBase = locale === "es" ? `${base}/circuitos` : `${base}/tours`;
  const destBase = locale === "es" ? `${base}/destinos` : `${base}/destinations`;
  const contactBase = locale === "es" ? `${base}/contacto` : `${base}/contact`;
  const waUrl = buildWhatsAppUrl(settings, buildWhatsAppMessage(settings, { locale }));

  return (
    <footer className="site-footer">
      <div className="travel-container footer-invitation">
        <div><p className="eyebrow text-lime">INDIA &amp; NEPAL · VAMOS A LA INDIA</p><h2>{locale === "hi" ? "सफ़र अभी बाकी है।" : "Nos vemos en el camino."}</h2></div>
        <Link href={contactBase} className="travel-button travel-button-lime shrink-0">{t.nav.contact}<ArrowUpRight size={18} /></Link>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="mb-4">
            <span className="inline-flex items-center bg-[#FFF9EF] rounded-2xl px-4 py-2.5 shadow-sm">
              <img
                src={settings.logo_url || "/images/vamos-logo-transparent.png"}
                alt={settings.brand_name || t.brand}
                className="h-16 w-auto object-contain"
              />
            </span>
          </div>
          <p className="text-sm text-muted leading-relaxed mb-4">
            {t.footer.description}
          </p>
          <p className="text-xs font-medium text-charcoal/80 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-lime" />
            <span>Delhi, India</span>
          </p>
        </div>

        <div>
          <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal mb-4">
            {t.footer.navigation}
          </h4>
          <ul className="space-y-2.5 text-sm text-muted">
            <li><Link href={base} className="hover:text-charcoal transition">{t.nav.home}</Link></li>
            <li><Link href={locale === "es" ? `${base}/nosotros` : `${base}/about`} className="hover:text-charcoal transition">{t.nav.about}</Link></li>
            <li><Link href={toursBase} className="hover:text-charcoal transition">{t.nav.tours}</Link></li>
            <li><Link href={destBase} className="hover:text-charcoal transition">{t.nav.destinations}</Link></li>
            <li><Link href={locale === "es" ? `${base}/experiencias` : `${base}/experiences`} className="hover:text-charcoal transition">{t.nav.experiences}</Link></li>
            <li><Link href={locale === "es" ? `${base}/galeria` : `${base}/gallery`} className="hover:text-charcoal transition">{t.nav.gallery}</Link></li>
            <li><Link href={contactBase} className="hover:text-charcoal transition">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal mb-4">
            {t.footer.popularTours}
          </h4>
          <ul className="space-y-2.5 text-sm text-muted">
            {tours.slice(0, 5).map((tour) => (
              <li key={tour.slug}>
                <Link href={`${toursBase}/${tour.slug}`} className="hover:text-charcoal transition">
                  {tour.title}
                </Link>
              </li>
            ))}
          </ul>
          <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal mt-6 mb-3">
            {t.footer.destinations}
          </h4>
          <div className="flex flex-wrap gap-1.5 text-xs text-charcoal/80">
            {destinations.slice(0, 8).map((d) => (
              <Link
                key={d.slug}
                href={`${destBase}/${d.slug}`}
                className="px-2.5 py-1 rounded-full bg-ivory border border-black/5 hover:border-plum hover:text-plum transition"
              >
                {d.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal mb-4">
            {t.nav.contact}
          </h4>
          <div className="space-y-3 text-sm text-muted">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ivory/10 hover:bg-ivory/20 text-white px-5 py-2.5 rounded-full font-semibold text-xs transition"
            >
              <MessageCircle className="w-4 h-4 text-lime" />
              <span>{t.nav.whatsappCta}</span>
            </a>
            {settings.email && (
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-lime" />
                <a href={`mailto:${settings.email}`} className="hover:text-charcoal">
                  {settings.email}
                </a>
              </p>
            )}
            {settings.office_address && (
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-plum shrink-0 mt-0.5" />
                <span>{settings.office_address}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <p>
          &copy; {new Date().getFullYear()} {settings.brand_name || t.brand}. {t.footer.rights}
        </p>
        <div className="flex items-center gap-6 font-medium">
          <Link href={`${base}/legal/privacidad`} className="hover:text-charcoal transition">
            {t.footer.privacy}
          </Link>
          <Link href={`${base}/legal/terminos`} className="hover:text-charcoal transition">
            {t.footer.terms}
          </Link>
        </div>
      </div>
    </footer>
  );
}
