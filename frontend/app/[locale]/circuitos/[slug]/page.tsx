import type { Metadata } from "next";
import { getTourDetail } from "@/lib/api";
import type { Locale } from "@/lib/types";
import { TourDetailContent } from "@/features/tours/TourDetailContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = raw === "hi" ? "hi" : raw === "en" ? "en" : "es";
  const tour = await getTourDetail(slug, locale);
  if (!tour) return { title: "Circuito | Vamos a La India" };
  return {
    title: `${tour.title} (${tour.duration_label}) | Vamos a La India`,
    description: tour.short_description,
    alternates: {
      canonical: `/${locale}/${locale === "hi" ? "tours" : "circuitos"}/${slug}`,
      languages: {
        es: `/es/circuitos/${slug}`,
        hi: `/hi/tours/${slug}`,
      },
    },
  };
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
