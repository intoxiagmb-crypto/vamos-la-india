import { pageMetadata } from "@/lib/seo/metadata";
import { parseLocale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(parseLocale(locale), "contact");
}

import type { Locale } from "@/lib/types";
import { ContactContent } from "@/features/pages/ContactContent";

export default async function ContactoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <ContactContent locale={(locale === "hi" ? "hi" : locale === "en" ? "en" : "es") as Locale} />;
}
