import { StructuredData } from "@/components/StructuredData";
import { organizationSchema, websiteSchema } from "@/lib/seo/schema";
import { notFound } from "next/navigation";
import Script from "next/script";
import { getDestinations, getSettings, getTours } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { TravelRibbon } from "@/components/TravelDesign";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (rawLocale !== "es" && rawLocale !== "hi" && rawLocale !== "en") {
    notFound();
  }
  const locale: Locale = rawLocale;

  const [settings, tours, destinations] = await Promise.all([
    getSettings(),
    getTours(locale),
    getDestinations(locale),
  ]);

  const configuredGaId = settings.google_analytics_id || process.env.NEXT_PUBLIC_GA_ID || "";
  const gaId = /^G-[A-Z0-9]+$/.test(configuredGaId) ? configuredGaId : "";

  return (
    <div lang={locale}>
      <StructuredData data={organizationSchema(settings)} />
      <StructuredData data={websiteSchema()} />
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
          </Script>
        </>
      )}
      <a href="#main-content" className="skip-link">{locale === "hi" ? "मुख्य सामग्री पर जाएं" : locale === "en" ? "Skip to content" : "Saltar al contenido"}</a>
      <TravelRibbon locale={locale} />
      <Header locale={locale} settings={settings} />
      <main id="main-content" className="site-main min-h-screen">{children}</main>
      <Footer
        locale={locale}
        settings={settings}
        tours={tours}
        destinations={destinations}
      />
      <FloatingWhatsApp locale={locale} settings={settings} />
    </div>
  );
}
