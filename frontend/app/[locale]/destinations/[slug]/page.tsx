import { notFound } from "next/navigation";
import { parseLocale } from "@/lib/types";
import { getDestinationDetail } from "@/lib/api";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = parseLocale(raw);
  const destination = await getDestinationDetail(slug, locale);
  if (!destination) notFound();
  const title = locale === "es" ? `Viajes a ${destination.name}: lugares y circuitos`
    : locale === "hi" ? `${destination.name}: पर्यटन स्थल और टूर`
    : `${destination.name} Tours & Places to Visit`;
  return pageMetadata(locale, "destinations", { title, description: destination.description, slug: destination.slug, image: destination.image, availableLocales: destination.available_locales || ["es"] });
}

import type { Locale } from "@/lib/types";
import { DestinationDetailContent } from "@/features/pages/DestinationDetailContent";

export default async function DestinationDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  return <DestinationDetailContent slug={slug} locale={(locale === "hi" ? "hi" : locale === "en" ? "en" : "es") as Locale} />;
}
