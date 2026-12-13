import { pageMetadata } from "@/lib/seo/metadata";
import { parseLocale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(parseLocale(locale), "terms", { noindex: true });
}

import type { Locale } from "@/lib/types";

export default async function TerminosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isHi = locale === "hi";
  return (
    <div className="pt-28 pb-20 bg-ivory min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white rounded-2xl p-8 border border-plum/25 shadow-sm space-y-4">
        <h1 className="font-serif text-3xl font-bold text-charcoal">
          {isHi ? "नियम और शर्तें" : locale === "en" ? "Terms and Conditions" : "Términos y Condiciones"}
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          {isHi
            ? "इस वेबसाइट पर दिखाए गए सभी यात्रा कार्यक्रम सूचनात्मक हैं। अंतिम कोटेशन, होटल श्रेणी और उपलब्धता की पुष्टि हमारी टीम द्वारा व्हाट्सएप पर सीधे संवाद के बाद की जाती है।"
            : locale === "en" ? "Published itineraries are for information. Tailored prices, availability and service confirmation are agreed directly with the Vamos a La India team after your WhatsApp enquiry."
            : "Los itinerarios publicados tienen carácter informativo. Las tarifas personalizadas, disponibilidad y confirmación de servicios se acuerdan directamente con el equipo de Vamos a La India tras su consulta por WhatsApp."}
        </p>
      </div>
    </div>
  );
}
