import { notFound } from "next/navigation";
import { parseLocale } from "@/lib/types";
import { pageMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";
import { getTourDetail } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { TourDetailContent } from "@/features/tours/TourDetailContent";

export async function generateMetadata({ params }: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = parseLocale(raw);
  const tour = await getTourDetail(slug, locale);
  if (!tour) notFound();
  return pageMetadata(locale, "tours", {
    title: `${tour.title} · ${tour.duration_label}`,
    description: tour.short_description,
    slug: tour.slug, image: tour.image, availableLocales: tour.available_locales || ["es"],
  });
}

export default async function CircuitoDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  return (
    <TourDetailContent
      slug={slug}
      locale={(locale === "hi" ? "hi" : locale === "en" ? "en" : "es") as Locale}
    />
  );
}
