import { parseLocale } from "@/lib/types";
import { pageMetadata } from "@/lib/seo/metadata";
import { TravelGuideContent } from "@/features/pages/TravelGuideContent";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(parseLocale(locale), "guide");
}
export default async function TravelGuide({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <TravelGuideContent locale={parseLocale(locale)} />;
}
