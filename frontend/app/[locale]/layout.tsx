import { StructuredData } from "@/components/StructuredData";
import { organizationSchema, websiteSchema } from "@/lib/seo/schema";
import { notFound } from "next/navigation";
import { Analytics } from "@/components/Analytics";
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

  const configuredGaId = process.env.NEXT_PUBLIC_GA_ID || settings.google_analytics_id || "";
  const gaId = /^G-[A-Z0-9]+$/.test(configuredGaId) ? configuredGaId : "";

  return (
    <div lang={locale}>
      <StructuredData data={organizationSchema(settings)} />
      <StructuredData data={websiteSchema()} />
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
      {gaId && <Analytics measurementId={gaId} locale={locale} />}
      <FloatingWhatsApp locale={locale} settings={settings} />
    </div>
  );
}
