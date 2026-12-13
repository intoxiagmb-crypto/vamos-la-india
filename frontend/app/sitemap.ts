import type { MetadataRoute } from "next";
import { getDestinations, getTours } from "@/lib/api";
import { locales, pagePath, type PageKey } from "@/lib/routes";
import { absoluteUrl, INDEXABLE } from "@/lib/seo/config";
import { languageAlternates } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!INDEXABLE) return [];
  const [tours, destinations] = await Promise.all([getTours("es"), getDestinations("es")]);
  const pages: PageKey[] = ["home", "tours", "destinations", "experiences", "about", "gallery", "contact", "guide"];
  const entries: MetadataRoute.Sitemap = [];
  const append = (page: PageKey, slug?: string) => {
    for (const locale of locales) {
      entries.push({ url: absoluteUrl(pagePath(locale, page, slug)), alternates: { languages: languageAlternates(page, slug) } });
    }
  };
  pages.forEach((page) => append(page));
  tours.forEach((tour) => append("tours", tour.slug));
  destinations.forEach((destination) => append("destinations", destination.slug));
  // No fabricated lastModified values: the API does not expose editorial dates.
  return entries;
}
