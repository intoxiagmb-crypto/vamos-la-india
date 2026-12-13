import { ArrowUpRight, Compass, MapPin } from "lucide-react";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale, TourListItem, WebsiteSettingsData } from "@/lib/types";

export function ContactSection({ locale, settings, tours }: {
  locale: Locale;
  settings: WebsiteSettingsData;
  tours: TourListItem[];
}) {
  const t = getMessages(locale).contact;
  const waUrl = buildWhatsAppUrl(settings, buildWhatsAppMessage(settings, { locale }), locale);

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-section-heading" lang={locale}>
      <div className="travel-container contact-layout">
        <div className="contact-intro">
          <p className="eyebrow"><span aria-hidden="true">✳</span>{t.eyebrow}</p>
          <h2 id="contact-section-heading">{t.homeTitle}</h2>
          <p className="contact-intro-copy">{t.subtitle}</p>
          <ul className="contact-benefits">
            <li>
              <span className="contact-benefit-icon"><Compass size={20} aria-hidden="true" /></span>
              <div><h3>{t.personalTitle}</h3><p>{t.personalDescription}</p></div>
            </li>
            <li>
              <span className="contact-benefit-icon"><MapPin size={20} aria-hidden="true" /></span>
              <div><h3>{t.localTitle}</h3><p>{t.localDescription}</p></div>
            </li>
          </ul>
          <div className="contact-direct">
            <h3>{t.directTitle}</h3>
            <p>{t.directDescription}</p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{t.directCta}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="contact-region"><MapPin size={14} aria-hidden="true" />{t.regionLabel}</p>
        </div>
        <ContactInquiryForm locale={locale} settings={settings} tours={tours} />
      </div>
    </section>
  );
}
