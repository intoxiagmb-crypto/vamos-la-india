import type { Metadata } from "next";
import type { Locale } from "../types";
import { locales, pagePath, type PageKey } from "../routes";
import { absoluteUrl, BRAND, INDEXABLE } from "./config";
import { pageCopy } from "./copy";

export function languageAlternates(page: PageKey, slug?: string, available: Locale[] = locales) {
  return Object.fromEntries([
    ...available.map((locale) => [locale, absoluteUrl(pagePath(locale, page, slug))]),
    ...(available.includes("es") ? [["x-default", absoluteUrl(pagePath("es", page, slug))]] : []),
  ]);
}

export function pageMetadata(locale: Locale, page: PageKey, options: {
  title?: string; description?: string; slug?: string; image?: string; noindex?: boolean; availableLocales?: Locale[];
} = {}): Metadata {
  const [defaultTitle, defaultDescription] = pageCopy[locale][page];
  const title = options.title || defaultTitle;
  const prose = (options.description || defaultDescription).replace(/\s+/g, " ").trim();
  const excerpt = prose.slice(0, 180);
  const description = prose.length > 180 ? `${excerpt.slice(0, excerpt.lastIndexOf(" ") > 100 ? excerpt.lastIndexOf(" ") : 180)}…` : prose;
  const url = absoluteUrl(pagePath(locale, page, options.slug));
  const fullTitle = title.includes(BRAND) ? title : `${title} | ${BRAND}`;
  const image = absoluteUrl(options.image || "/images/himalaya.jpg");
  const available = options.availableLocales || locales;
  const translated = available.includes(locale);
  const index = INDEXABLE && !options.noindex && translated;
  return {
    title: { absolute: fullTitle }, description,
    alternates: { canonical: url, languages: translated ? languageAlternates(page, options.slug, available) : undefined },
    robots: { index, follow: true, googleBot: { index, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: { type: "website", title: fullTitle, description, url, siteName: BRAND,
      locale: { es: "es_ES", en: "en_US", hi: "hi_IN" }[locale],
      alternateLocale: available.filter((l) => l !== locale).map((l) => ({ es: "es_ES", en: "en_US", hi: "hi_IN" })[l]),
      images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
