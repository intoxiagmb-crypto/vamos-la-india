import type { Locale } from "@/lib/types";
import { ToursPageContent } from "@/features/tours/ToursPageContent";

export default async function CircuitosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ToursPageContent locale={(locale === "hi" ? "hi" : locale === "en" ? "en" : "es") as Locale} />;
}
