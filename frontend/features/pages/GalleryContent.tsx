import { PageHero } from "@/components/TravelDesign";
import { getGallery } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { getMessages } from "@/messages";
import { GalleryGrid } from "@/components/GalleryGrid";

export async function GalleryContent({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const images = await getGallery(locale);

  return (
    <div className="pb-20 bg-ivory min-h-screen">
      <PageHero eyebrow={t.gallery.eyebrow} title={t.gallery.title} description={t.gallery.subtitle} image="/images/himalaya.jpg" imageAlt="" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16">

        <GalleryGrid images={images} locale={locale} showFilters />
      </div>
    </div>
  );
}
