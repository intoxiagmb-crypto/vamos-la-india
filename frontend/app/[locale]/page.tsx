import { StructuredData } from "@/components/StructuredData";
import { webPageSchema } from "@/lib/seo/schema";
import { guideCopy } from "@/lib/seo/guide-copy";
import { pagePath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";
import Image from "@/components/TravelImage";
import Link from "next/link";
import { ArrowUpRight, Car, CheckCircle2, Compass, Globe, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { SectionHeading, TravelStamp } from "@/components/TravelDesign";
import {
  getAddons,
  getDestinations,
  getFaqs,
  getGallery,
  getSettings,
  getTestimonials,
  getTours,
} from "@/lib/api";
import type { Locale } from "@/lib/types";
import { parseLocale } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { TourCard } from "@/components/TourCard";
import { GalleryGrid } from "@/components/GalleryGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactSection } from "@/components/ContactSection";
import { FadeInSection } from "@/components/FadeInSection";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { HeroBannerSlider } from "@/components/HeroBannerSlider";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(parseLocale(locale), "home");
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = parseLocale(raw);
  const t = getMessages(locale);

  const [settings, tours, destinations, addons, gallery, faqs, testimonials] =
    await Promise.all([
      getSettings(),
      getTours(locale),
      getDestinations(locale),
      getAddons(locale),
      getGallery(locale),
      getFaqs(locale),
      getTestimonials(),
    ]);

  const toursBase = locale === "es" ? `/${locale}/circuitos` : `/${locale}/tours`;
  const destBase = locale === "es" ? `/${locale}/destinos` : `/${locale}/destinations`;
  const aboutBase = locale === "es" ? `/${locale}/nosotros` : `/${locale}/about`;
  const expBase = locale === "es" ? `/${locale}/experiencias` : `/${locale}/experiences`;
  const galleryBase = locale === "es" ? `/${locale}/galeria` : `/${locale}/gallery`;

  const generalWaUrl = buildWhatsAppUrl(
    settings,
    buildWhatsAppMessage(settings, { locale })
  );

  const featuredDestinations = destinations.slice(0, 4);

  const includedExperiences =
    locale === "en"
      ? [
          "Visit the Taj Mahal in Agra",
          "Take a rickshaw ride through Chandni Chowk in Old Delhi",
          "Explore Amber Fort in Jaipur",
          "Enjoy a camel safari in the Thar Desert near Jaisalmer",
          "Experience Ganga Aarti and a boat ride in Varanasi",
          "Take a Lake Pichola boat ride and enjoy folk dance at Bagore ki Haveli",
          "Discover temples and stupas in Nepal’s Kathmandu Valley",
        ]
      : locale === "hi"
      ? [
          "ताजमहल का दर्शन (आगरा)",
          "पुरानी दिल्ली के चांदनी चौक में रिक्शा की सवारी",
          "जयपुर के आमेर किले में हाथी की सवारी",
          "जैसलमेर के थार मरुस्थल में ऊँट सफारी",
          "वाराणसी में गंगा आरती और नौका विहार",
          "उदयपुर में पिछोला झील नौका विहार और बागोर की हवेली नृत्य",
          "नेपाल की काठमांडू घाटी के पवित्र मंदिर और स्तूप",
        ]
      : [
          "Visita al incomparable Taj Mahal (Agra)",
          "Paseo en rickshaw por Chandni Chowk (Delhi Antigua)",
          "Subida en elefante al Fuerte Amber (Jaipur)",
          "Safari de camello en el Desierto de Thar (Jaisalmer)",
          "Ceremonia nocturna Aarti y paseo en barco por el Ganges (Varanasi)",
          "Paseo en barco por el Lago Pichola y danza en Bagore ki Haveli (Udaipur)",
          "Experiencias espirituales en el Valle de Katmandú (Nepal)",
        ];

  const trustIcons = [Compass, Globe, Car, ShieldCheck];

  return (
    <div className="bg-ivory">
      <StructuredData data={webPageSchema(locale, "home")} />
      <HeroBannerSlider locale={locale} />
      <section className="travel-container py-12">
        <h2 className="font-serif text-2xl mb-4">{locale === "es" ? "Tu operador turístico en Delhi para India y Nepal" : locale === "hi" ? "भारत और नेपाल यात्रा के लिए दिल्ली स्थित टूर ऑपरेटर" : "Your Delhi-based tour operator for India and Nepal"}</h2>
        <p className="max-w-4xl leading-relaxed text-muted">{guideCopy[locale].identity}</p>
        <Link className="inline-block mt-5 underline underline-offset-4 font-semibold" href={pagePath(locale, "guide")}>{guideCopy[locale].link}</Link>
      </section>

      <div id="explore" className="travel-container search-section">
        <HeroSearchBar locale={locale} destinations={destinations} />
        <div className="trust-strip">
          {t.whyUs.items.map((item, idx) => {
            const Icon = trustIcons[idx];
            return <div key={item.title} className="trust-item"><Icon strokeWidth={1.5} /><div><h3>{item.title}</h3><p>{item.desc}</p></div></div>;
          })}
        </div>
      </div>

      <section className="travel-section">
        <FadeInSection className="travel-container">
          <SectionHeading eyebrow={t.destinations.eyebrow} title={locale === "hi" ? "आपकी अगली कहानी, यहाँ से।" : locale === "en" ? "Your next story starts here." : "Tu próxima historia empieza aquí."} description={t.destinations.subtitle}>
            <Link href={destBase} className="travel-link">{t.nav.destinations}<ArrowUpRight size={17} /></Link>
          </SectionHeading>
          <div className="home-destinations grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredDestinations.map((dest, index) => (
              <Link key={dest.slug} href={`${destBase}/${dest.slug}`} className="destination-postcard group">
                <div className="destination-postcard-image">
                  <Image src={dest.image} alt={dest.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 text-[10px] font-bold bg-ivory text-plum px-2 py-1 border border-plum">{String(index + 1).padStart(2, "0")} / {dest.country}</span>
                </div>
                <div className="destination-postcard-copy"><div><h3>{dest.name}</h3><p>{dest.tours_count} {t.destinations.toursCount}</p></div><ArrowUpRight /></div>
              </Link>
            ))}
          </div>
        </FadeInSection>
      </section>

      <section className="journal-banner travel-section">
        <FadeInSection className="travel-container journal-banner-inner">
          <div className="journal-photo">
            <Image src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=85" alt="Taj Mahal, Agra" fill sizes="(max-width: 768px) 90vw, 45vw" className="object-cover" />
            <TravelStamp value="दिल से" label={locale === "hi" ? "दिल्ली से, आपके लिए" : locale === "en" ? "FROM DELHI, WITH LOVE" : "DE DELHI, CON AMOR"} tone="petal" className="[&_strong]:!text-2xl" />
          </div>
          <div>
            <p className="eyebrow"><span aria-hidden="true">✳</span> {t.intro.eyebrow}</p>
            <h2 className="display-heading">{locale === "hi" ? "पर्यटक नहीं। कहानी का हिस्सा बनें।" : locale === "en" ? "Be part of the story." : "No solo visites. Forma parte."}</h2>
            <p className="text-sm leading-relaxed mt-6 mb-4">{t.intro.p1}</p>
            <p className="text-sm leading-relaxed text-plum/75 mb-7">{t.intro.p2}</p>
            <Link href={aboutBase} className="travel-button travel-button-light">{t.intro.cta}<ArrowUpRight size={16} /></Link>
          </div>
        </FadeInSection>
      </section>

      <section className="travel-section">
        <FadeInSection className="travel-container">
          <SectionHeading eyebrow={t.tours.eyebrow} title={locale === "hi" ? "यादगार सफ़र, आपके नाम।" : locale === "en" ? "Great journeys. Lasting stories." : "Grandes viajes. Mejores historias."} description={t.tours.subtitle}>
            <Link href={toursBase} className="travel-link">{t.tours.viewAll}<ArrowUpRight size={17} /></Link>
          </SectionHeading>
          <div className="home-tour-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {tours.map((tour) => <TourCard key={tour.slug} tour={tour} locale={locale} settings={settings} />)}
          </div>
          <Link href={toursBase} className="home-all-tours">{t.tours.viewAll}<ArrowUpRight size={18} aria-hidden="true" /></Link>
        </FadeInSection>
      </section>

      <section className="experiences-section travel-section">
        <FadeInSection className="travel-container">
          <SectionHeading eyebrow={t.experiences.eyebrow} title={locale === "hi" ? "छोटे पल। गहरी यादें।" : locale === "en" ? "Moments that stay with you." : "Momentos que se quedan contigo."} description={t.experiences.subtitle}>
            <Link href={expBase} className="travel-link">{t.nav.experiences}<ArrowUpRight size={17} /></Link>
          </SectionHeading>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="paper-panel !bg-ivory">
              <span className="inline-block bg-lime border border-plum px-4 py-2 rounded-full text-xs font-bold mb-6">{t.experiences.includedBadge}</span>
              <ul className="space-y-4">{includedExperiences.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed"><CheckCircle2 className="w-4 h-4 shrink-0 mt-1" /><span>{item}</span></li>)}</ul>
            </div>
            <div className="paper-panel !bg-petal/30">
              <span className="inline-block bg-petal border border-plum px-4 py-2 rounded-full text-xs font-bold mb-6">{t.experiences.optionalBadge}</span>
              <ul className="space-y-4">{addons.map((addon) => <li key={addon.id} className="flex gap-3 text-sm"><Sparkles className="w-4 h-4 shrink-0 mt-1" /><div><span className="font-bold">{addon.name}</span><p className="text-xs text-muted mt-1 leading-relaxed">{addon.description}</p></div></li>)}</ul>
            </div>
          </div>
        </FadeInSection>
      </section>

      <section className="travel-section">
        <FadeInSection className="travel-container">
          <SectionHeading eyebrow={t.gallery.eyebrow} title={locale === "hi" ? "यहाँ से एक पोस्टकार्ड।" : locale === "en" ? "Postcards from an unforgettable journey." : "Postales de un viaje inolvidable."} description={t.gallery.subtitle}>
            <Link href={galleryBase} className="travel-link">{t.nav.gallery}<ArrowUpRight size={17} /></Link>
          </SectionHeading>
          <GalleryGrid images={gallery.slice(0, 8)} locale={locale} showFilters={false} />
        </FadeInSection>
      </section>

      <section className="relative overflow-hidden py-24 sm:py-32 text-ivory">
        <Image src="/images/himalaya.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-plum/65" />
        <FadeInSection className="travel-container relative text-center">
          <p className="eyebrow justify-center text-lime"><span aria-hidden="true">✳</span>{t.customTravel.eyebrow}</p>
          <h2 className="display-heading max-w-3xl mx-auto">{t.customTravel.title}</h2>
          <p className="max-w-xl mx-auto mt-6 mb-8 text-sm leading-relaxed">{t.customTravel.subtitle}</p>
          <a href={generalWaUrl} target="_blank" rel="noopener noreferrer" className="travel-button travel-button-lime">{t.customTravel.cta}<ArrowUpRight size={17} /></a>
        </FadeInSection>
      </section>

      {testimonials.length > 0 && <section className="travel-section"><FadeInSection className="travel-container">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} centered />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{testimonials.map((rev) => <blockquote key={rev.id} className="paper-panel"><span aria-hidden="true" className="font-serif text-6xl text-plum">“</span><p className="text-sm leading-relaxed mb-6">{rev.quote}</p><footer className="text-xs font-bold">{rev.author_name}{rev.author_country ? ` · ${rev.author_country}` : ""}</footer></blockquote>)}</div>
      </FadeInSection></section>}

      <section className="travel-section">
        <FadeInSection className="travel-container faq-layout">
          <div><SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} /><Compass size={65} strokeWidth={1} className="text-plum/40" /></div>
          <FaqAccordion faqs={faqs} />
        </FadeInSection>
      </section>

      <ContactSection locale={locale} settings={settings} tours={tours} />
    </div>
  );
}
