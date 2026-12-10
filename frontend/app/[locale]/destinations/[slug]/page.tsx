import type { Locale } from "@/lib/types";
import { DestinationDetailContent } from "@/features/pages/DestinationDetailContent";

export default async function DestinationDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  return <DestinationDetailContent slug={slug} locale={(locale === "hi" ? "hi" : locale === "en" ? "en" : "es") as Locale} />;
}
