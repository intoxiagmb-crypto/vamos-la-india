import { StructuredData } from "@/components/StructuredData";
import { webPageSchema } from "@/lib/seo/schema";
import { PageHero } from "@/components/TravelDesign";
import { Mail, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getSettings, getTours } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";

export async function ContactContent({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const [settings, tours] = await Promise.all([getSettings(), getTours(locale)]);
  const waUrl = buildWhatsAppUrl(settings, buildWhatsAppMessage(settings, { locale }), locale);

  return (
    <div className="pb-20 bg-ivory min-h-screen">
      <StructuredData data={webPageSchema(locale, "contact", "ContactPage")} />
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} description={t.contact.subtitle} image="/images/himalaya.jpg" imageAlt="" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-16">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-sky rounded-xl p-6 sm:p-8 border border-plum/30 shadow-soft space-y-5 h-fit">
            <h2 className="font-serif text-2xl font-bold text-charcoal">
              {t.contact.agencyDetails}
            </h2>
            <p className="text-sm text-charcoal/85 flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-plum shrink-0" />
              <span>{t.contact.basedIn}</span>
            </p>
            {settings.office_address && (
              <p className="text-sm text-muted">{settings.office_address}</p>
            )}
            {settings.email && (
              <p className="text-sm text-charcoal/85 flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-plum shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-plum">
                  {settings.email}
                </a>
              </p>
            )}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-plum hover:bg-plum-light text-white py-3 px-5 rounded-full font-semibold text-sm transition"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>{t.nav.whatsappCta}</span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <ContactInquiryForm locale={locale} settings={settings} tours={tours} />
          </div>
        </div>
      </div>
    </div>
  );
}
