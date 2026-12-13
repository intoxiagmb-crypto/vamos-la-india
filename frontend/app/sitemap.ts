import { blogSlugs } from "@/lib/blog";
import type { MetadataRoute } from "next";
import { getDestinations, getTours } from "@/lib/api";
import { locales, pagePath, type PageKey } from "@/lib/routes";
import type { Locale } from "@/lib/types";
import { absoluteUrl, INDEXABLE } from "@/lib/seo/config";
import { languageAlternates } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!INDEXABLE) return [];
  const [tours, destinations] = await Promise.all([getTours("es"), getDestinations("es")]);
  const pages: PageKey[] = ["home", "tours", "destinations", "experiences", "about", "gallery", "contact", "guide", "blog"];
  const entries: MetadataRoute.Sitemap = [];
  const append = (page: PageKey, slug?: string, available: Locale[] = locales) => {
    for (const locale of available) entries.push({ url: absoluteUrl(pagePath(locale, page, slug)), alternates: { languages: languageAlternates(page, slug, available) } });
  };
  pages.forEach((page) => append(page));
  blogSlugs.forEach((slug) => append("blog", slug));
  tours.forEach((tour) => append("tours", tour.slug, tour.available_locales || ["es"]));
  destinations.forEach((destination) => append("destinations", destination.slug, destination.available_locales || ["es"]));
  return entries;
}
