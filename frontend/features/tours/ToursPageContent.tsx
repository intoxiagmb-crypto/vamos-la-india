import { StructuredData } from "@/components/StructuredData";
import { tourListSchema, webPageSchema } from "@/lib/seo/schema";
import { PageHero } from "@/components/TravelDesign";
import { Suspense } from "react";
import { getDestinations, getSettings, getTours } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { getMessages } from "@/messages";
import { TourCatalog } from "@/components/TourCatalog";

export async function ToursPageContent({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const [tours, destinations, settings] = await Promise.all([
    getTours(locale),
    getDestinations(locale),
    getSettings(),
  ]);

  return (
    <div className="pb-20 bg-ivory min-h-screen">
      <StructuredData data={webPageSchema(locale, "tours", "CollectionPage")} />
      <StructuredData data={tourListSchema(tours, locale)} />
      <PageHero eyebrow={t.tours.eyebrow} title={t.tours.title} description={t.tours.subtitle} image="/images/himalaya.jpg" imageAlt="" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16">

        <Suspense fallback={<div className="py-12 text-center text-sm text-muted">...</div>}>
          <TourCatalog
            tours={tours}
            destinations={destinations}
            locale={locale}
            settings={settings}
          />
        </Suspense>
      </div>
    </div>
  );
}
