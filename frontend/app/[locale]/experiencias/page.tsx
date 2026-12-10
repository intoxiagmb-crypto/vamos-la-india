import type { Locale } from "@/lib/types";
import { ExperiencesContent } from "@/features/pages/ExperiencesContent";

export default async function ExperienciasPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <ExperiencesContent locale={(locale === "hi" ? "hi" : locale === "en" ? "en" : "es") as Locale} />;
}
