import { pagePath } from "@/lib/routes";
import { guideCopy } from "@/lib/seo/guide-copy";
import Link from "next/link";
import Image from "@/components/TravelImage";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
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
  const waUrl = buildWhatsAppUrl(settings, buildWhatsAppMessage(settings, { locale }), locale);

  const fallbackTours = [
    { slug: "triangulo-de-oro", title: locale === "hi" ? "स्वर्ण त्रिभुज यात्रा" : locale === "en" ? "Golden Triangle" : "Tríangulo Dorado" },
    { slug: "triangulo-de-oro-varanasi", title: locale === "hi" ? "स्वर्ण त्रिभुज और वाराणसी" : locale === "en" ? "Golden Triangle with Varanasi" : "Tríangulo Dorado con Varanasi" },
    { slug: "viaje-clasico-mistico", title: locale === "hi" ? "क्लासिक और रहस्यमयी भारत" : locale === "en" ? "Classic & Mystical Journey" : "Viaje Clásico y Místico" },
    { slug: "majestuoso-rajasthan", title: locale === "hi" ? "शाही राजस्थान" : locale === "en" ? "Majestic Rajasthan" : "Majestuoso Rajasthan" },
    { slug: "triangulo-de-oro-nepal", title: locale === "hi" ? "स्वर्ण त्रिभुज और नेपाल" : locale === "en" ? "Golden Triangle with Nepal" : "Tríangulo Dorado con Nepal" },
  ];

  const fallbackDestinations = [
    { slug: "delhi", name: locale === "hi" ? "दिल्ली" : "Delhi" },
    { slug: "agra", name: locale === "hi" ? "आगरा" : "Agra" },
    { slug: "jaipur", name: locale === "hi" ? "जयपुर" : "Jaipur" },
    { slug: "varanasi", name: locale === "hi" ? "वाराणसी" : "Varanasi" },
    { slug: "udaipur", name: locale === "hi" ? "उदयपुर" : "Udaipur" },
    { slug: "jaisalmer", name: locale === "hi" ? "जैसलमेर" : "Jaisalmer" },
    { slug: "kathmandu", name: locale === "hi" ? "काठमांडू" : locale === "en" ? "Kathmandu" : "Katmandú" },
    { slug: "alleppey", name: locale === "hi" ? "अलेप्पी" : "Alleppey" },
  ];

  const footerTours = tours.length > 0 ? tours.slice(0, 5) : fallbackTours;
  const footerDestinations = destinations.length > 0 ? destinations.slice(0, 8) : fallbackDestinations;

  const navigation = [
    { href: base, label: t.nav.home },
    { href: locale === "es" ? `${base}/nosotros` : `${base}/about`, label: t.nav.about },
    { href: toursBase, label: t.nav.tours },
    { href: destBase, label: t.nav.destinations },
    { href: locale === "es" ? `${base}/experiencias` : `${base}/experiences`, label: t.nav.experiences },
    { href: locale === "es" ? `${base}/galeria` : `${base}/gallery`, label: t.nav.gallery },
    { href: contactBase, label: t.nav.contact },
    { href: pagePath(locale, "blog"), label: locale === "hi" ? "ब्लॉग" : "Blog" },
    { href: pagePath(locale, "guide"), label: guideCopy[locale].link },
  ];

  return (
    <footer className="site-footer">
      <div className="travel-container">
        <div className="footer-invitation">
          <div>
            <p className="eyebrow text-lime">INDIA &amp; NEPAL · VAMOS A LA INDIA</p>
            <h2>
              {locale === "hi" ? "सफ़र अभी बाकी है।" : locale === "en" ? "See you on the road." : "Nos vemos en el camino."}
            </h2>
          </div>
          <Link href={contactBase} className="travel-button travel-button-lime shrink-0">
            <span>{t.footer.planTrip}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={base} className="footer-logo" aria-label={settings.brand_name || t.brand}>
              <Image
                width={847}
                height={453}
                sizes="150px"
                src={settings.logo_url || "/images/vamos-logo-transparent.png"}
                alt={settings.brand_name || t.brand}
                className="h-16 w-auto max-w-full object-contain"
                loading="lazy"
              />
            </Link>
            <p className="footer-description">{t.footer.description}</p>
            <p className="footer-location">
              <MapPin size={16} aria-hidden="true" />
              <span>{locale === "hi" ? "दिल्ली, भारत" : "Delhi, India"}</span>
            </p>
          </div>

          <nav aria-label={t.footer.navigation}>
            <h3 className="footer-heading">{t.footer.navigation}</h3>
            <ul className="footer-links">
              {navigation.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.popularTours}>
            <h3 className="footer-heading">{t.footer.popularTours}</h3>
            <ul className="footer-links">
              {footerTours.map((tour) => (
                <li key={tour.slug}>
                  <Link href={`${toursBase}/${tour.slug}`}>{tour.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <h3 className="footer-heading">{t.nav.contact}</h3>
            <p className="footer-contact-copy">{t.footer.contactDescription}</p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="footer-whatsapp">
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{t.nav.whatsappCta}</span>
              <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
            </a>
            {(settings.email || settings.office_address) && (
              <address className="footer-contact-details">
                {settings.email && (
                  <a href={`mailto:${settings.email}`}>
                    <Mail size={16} aria-hidden="true" />
                    <span>{settings.email}</span>
                  </a>
                )}
                {settings.office_address && (
                  <p><MapPin size={16} aria-hidden="true" /><span>{settings.office_address}</span></p>
                )}
              </address>
            )}
            <Link href={contactBase} className="footer-contact-link">
              {t.nav.contact}<ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <nav className="footer-destinations" aria-label={t.footer.destinations}>
          <h3 className="footer-heading">{t.footer.destinations}</h3>
          <ul>
            {footerDestinations.map((destination) => (
              <li key={destination.slug}>
                <Link href={`${destBase}/${destination.slug}`}>{destination.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {settings.brand_name || t.brand}. {t.footer.rights}</p>
          <div className="footer-legal">
            <Link href={`${base}/legal/privacidad`}>{t.footer.privacy}</Link>
            <Link href={`${base}/legal/terminos`}>{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
