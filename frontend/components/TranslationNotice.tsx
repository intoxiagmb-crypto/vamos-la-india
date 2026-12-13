import Link from "next/link";
import type { Locale } from "@/lib/types";
import { pagePath } from "@/lib/routes";

export function TranslationNotice({ locale, available, page, slug }: { locale: Locale; available: Locale[]; page: "tours" | "destinations"; slug: string }) {
  if (available.includes(locale)) return null;
  const text = {
    en: "This translation is being completed. Some details remain in Spanish. Read an available version for the full itinerary and services:",
    es: "Esta traducción está en preparación. Consulta una versión disponible para ver el programa y los servicios completos:",
    hi: "इस अनुवाद पर काम जारी है। कुछ विवरण स्पेनिश में हैं। पूरा कार्यक्रम और सेवाएँ उपलब्ध भाषा में देखें:",
  };
  return <aside className="travel-container py-4 text-sm" aria-label={locale === "hi" ? "भाषा की जानकारी" : locale === "es" ? "Idioma del contenido" : "Content language"}>
    <p>{text[locale]}</p><div className="flex gap-4 mt-2">{available.map(language => <Link key={language} className="underline" lang={language} href={pagePath(language, page, slug)}>{language === "es" ? "Español" : language === "hi" ? "हिन्दी" : "English"}</Link>)}</div>
  </aside>;
}
