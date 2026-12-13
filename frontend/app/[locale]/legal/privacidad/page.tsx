import { pageMetadata } from "@/lib/seo/metadata";
import { parseLocale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(parseLocale(locale), "privacy", { noindex: true });
}

import type { Locale } from "@/lib/types";

export default async function PrivacidadPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isHi = locale === "hi";
  return (
    <div className="pt-28 pb-20 bg-ivory min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white rounded-2xl p-8 border border-plum/25 shadow-sm space-y-4">
        <h1 className="font-serif text-3xl font-bold text-charcoal">
          {isHi ? "गोपनीयता नीति" : locale === "en" ? "Privacy" : "Política de Privacidad"}
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          {isHi
            ? "Vamos a La India इस वेबसाइट पर कोई यात्री खाता, पासपोर्ट विवरण या ऑनलाइन भुगतान डेटा एकत्र नहीं करता है। सभी यात्रा पूछताछ आपकी सहमति से सीधे WhatsApp के माध्यम से की जाती हैं।"
            : locale === "en" ? "Vamos a La India does not collect customer accounts, passport details or online payment information on this website. Travel enquiries are made voluntarily through WhatsApp."
            : "Vamos a La India no recopila cuentas de clientes, datos de pasaporte ni información de pagos en este sitio web. Todas las consultas se realizan voluntariamente a través de WhatsApp Click-to-Chat."}
        </p>
      </div>
    </div>
  );
}
