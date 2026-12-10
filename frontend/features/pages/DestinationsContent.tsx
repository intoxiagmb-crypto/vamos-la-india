import { PageHero } from "@/components/TravelDesign";
import Image from "@/components/TravelImage";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { getDestinations } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { getMessages } from "@/messages";

export async function DestinationsContent({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const destinations = await getDestinations(locale);
  const destBase = locale === "es" ? `/${locale}/destinos` : `/${locale}/destinations`;

  return (
    <div className="pb-20 bg-ivory min-h-screen">
      <PageHero eyebrow={t.destinations.eyebrow} title={t.destinations.title} description={t.destinations.subtitle} image="/images/himalaya.jpg" imageAlt="" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <Link
              key={dest.slug}
              href={`${destBase}/${dest.slug}`}
              className="destination-postcard group !flex flex-col"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="destination-postcard-copy !pb-2"><div><p>{dest.country}</p><h2 className="text-3xl font-extrabold">{dest.name}</h2></div><ArrowUpRight /></div>
              <div className="px-2 pb-6 pt-3 flex-1 flex flex-col">
                <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-3">
                  {dest.description}
                </p>
                <span className="mt-auto text-xs font-semibold text-plum flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-plum" />
                  {dest.tours_count} {t.destinations.toursCount}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
