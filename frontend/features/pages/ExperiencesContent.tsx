import { PageHero } from "@/components/TravelDesign";
import Image from "@/components/TravelImage";
import { CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { getAddons, getSettings } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export async function ExperiencesContent({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const [addons, settings] = await Promise.all([getAddons(locale), getSettings()]);

  const included =
    locale === "hi"
      ? [
          "ताजमहल का दर्शन (आगरा)",
          "पुरानी दिल्ली के चांदनी चौक में रिक्शा की सवारी",
          "जयपुर के आमेर किले में हाथी की सवारी",
          "जैसलमेर के थार मरुस्थल में ऊँट सफारी",
          "वाराणसी में गंगा आरती और नौका विहार",
          "उदयपुर में पिछोला झील नौका विहार और बागोर की हवेली नृत्य",
          "काठमांडू घाटी में स्वयंभूनाथ, बौद्धनाथ और पशुपतिनाथ",
        ]
      : [
          "Visita al Taj Mahal (Agra)",
          "Paseo en Rickshaw por Chandni Chowk (Delhi Antigua)",
          "Subida en Elefante al Fuerte Amber (Jaipur)",
          "Safari de Camello en el Desierto de Thar (Jaisalmer)",
          "Ceremonia nocturna Aarti y paseo en barco por el Ganges (Varanasi)",
          "Paseo en barco por el Lago Pichola y danza en Bagore ki Haveli (Udaipur)",
          "Patrimonio espiritual del Valle de Katmandú (Nepal)",
        ];

  return (
    <div className="pb-20 bg-ivory min-h-screen">
      <PageHero eyebrow={t.experiences.eyebrow} title={t.experiences.title} description={t.experiences.subtitle} image="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1800&q=85" imageAlt="Taj Mahal, Agra" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 space-y-14">

        <section className="bg-white rounded-xl p-6 sm:p-8 border border-plum/20 shadow-soft">
          <span className="inline-block px-3 py-1 rounded-full bg-plum text-white text-xs font-semibold mb-5">
            {t.experiences.includedBadge}
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {included.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-ivory">
                <CheckCircle2 className="w-5 h-5 text-plum shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-charcoal">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <span className="inline-block px-3 py-1 rounded-full bg-lime text-charcoal text-xs font-semibold mb-5">
            {t.experiences.optionalBadge}
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addons.map((addon) => {
              const waUrl = buildWhatsAppUrl(
                settings,
                buildWhatsAppMessage(settings, {
                  locale,
                  customerMessage: addon.name,
                })
              , locale);
              return (
                <div
                  key={addon.id}
                  className="bg-white rounded-xl overflow-hidden border border-plum/20 shadow-soft flex flex-col"
                >
                  <div className="relative h-48 w-full">
                    <Image
                      src={addon.image || "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80"}
                      alt={addon.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h2 className="font-serif text-lg font-bold text-charcoal mb-2 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-plum shrink-0 mt-1" />
                      <span>{addon.name}</span>
                    </h2>
                    <p className="text-xs text-muted leading-relaxed mb-4">
                      {addon.description}
                    </p>
                    <div className="mt-auto pt-3 border-t border-ivory flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-plum">
                        {addon.price ? `${addon.currency} ${addon.price}` : t.tourDetail.consultPrice}
                      </span>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-plum text-white px-4 py-2 rounded-full text-xs font-semibold"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-lime" />
                        <span>{t.tours.inquireWhatsapp}</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
