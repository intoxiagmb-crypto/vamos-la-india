import { pageMetadata } from "@/lib/seo/metadata";
import { parseLocale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(parseLocale(locale), "gallery");
}

import type { Locale } from "@/lib/types";
import { GalleryContent } from "@/features/pages/GalleryContent";

export default async function GaleriaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <GalleryContent locale={(locale === "hi" ? "hi" : locale === "en" ? "en" : "es") as Locale} />;
}
