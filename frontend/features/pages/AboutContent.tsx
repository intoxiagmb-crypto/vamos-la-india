import { StructuredData } from "@/components/StructuredData";
import { webPageSchema } from "@/lib/seo/schema";
import Image from "@/components/TravelImage";
import { PageHero, TravelStamp } from "@/components/TravelDesign";
import Link from "next/link";
import { Compass, MessageCircle, ShieldCheck } from "lucide-react";
import { getSettings } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export async function AboutContent({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const settings = await getSettings();
  const toursBase = locale === "es" ? `/${locale}/circuitos` : `/${locale}/tours`;
  const waUrl = buildWhatsAppUrl(settings, buildWhatsAppMessage(settings, { locale }), locale);

  return (
    <div className="pb-20 bg-ivory min-h-screen">
      <StructuredData data={webPageSchema(locale, "about", "AboutPage")} />
      <PageHero eyebrow={t.intro.eyebrow} title={t.intro.title} image="/images/himalaya.jpg" imageAlt="" />
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-16 space-y-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="journal-photo">
            <Image src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=85" alt="Taj Mahal, Agra" fill sizes="(max-width: 768px) 90vw, 45vw" className="object-cover" />
            <TravelStamp value="दिल से" label="DELHI · INDIA" tone="petal" className="[&_strong]:!text-2xl" />
          </div>
          <div className="space-y-5 text-sm leading-relaxed"><p className="eyebrow">INDIA &amp; NEPAL · VAMOS!</p><p>{t.intro.p1}</p><p className="text-muted">{t.intro.p2}</p></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {t.whyUs.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl p-7 border border-plum/20 shadow-soft odd:bg-sky/50 even:bg-petal/40"
            >
              <div className="w-10 h-10 rounded-full bg-plum/10 text-plum flex items-center justify-center mb-3">
                {idx % 2 === 0 ? (
                  <Compass className="w-5 h-5" />
                ) : (
                  <ShieldCheck className="w-5 h-5" />
                )}
              </div>
              <h2 className="font-serif text-lg font-bold text-charcoal mb-2">
                {item.title}
              </h2>
              <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href={toursBase}
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-plum text-plum font-semibold text-sm hover:bg-plum hover:text-white transition"
          >
            {t.hero.exploreCta}
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-plum text-white font-semibold text-sm hover:bg-plum-dark transition"
          >
            <MessageCircle className="w-4 h-4 text-lime" />
            <span>{t.hero.whatsappCta}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
