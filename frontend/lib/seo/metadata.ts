import type { Metadata } from "next";
import type { Locale } from "../types";
import { locales, pagePath, type PageKey } from "../routes";
import { absoluteUrl, BRAND, INDEXABLE } from "./config";
import { pageCopy } from "./copy";

export function languageAlternates(page: PageKey, slug?: string) {
  return Object.fromEntries([
    ...locales.map((locale) => [locale, absoluteUrl(pagePath(locale, page, slug))]),
    ["x-default", absoluteUrl(pagePath("es", page, slug))],
  ]);
}

export function pageMetadata(locale: Locale, page: PageKey, options: {
  title?: string; description?: string; slug?: string; image?: string; noindex?: boolean;
} = {}): Metadata {
  const [defaultTitle, defaultDescription] = pageCopy[locale][page];
  const title = options.title || defaultTitle;
  const description = options.description || defaultDescription;
  const url = absoluteUrl(pagePath(locale, page, options.slug));
  const fullTitle = title.includes(BRAND) ? title : `${title} | ${BRAND}`;
  const image = absoluteUrl(options.image || "/images/himalaya.jpg");
  const index = INDEXABLE && !options.noindex;
  return {
    title: { absolute: fullTitle }, description,
    alternates: { canonical: url, languages: languageAlternates(page, options.slug) },
    robots: { index, follow: true, googleBot: { index, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: { type: "website", title: fullTitle, description, url, siteName: BRAND,
      locale: { es: "es_ES", en: "en_US", hi: "hi_IN" }[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ({ es: "es_ES", en: "en_US", hi: "hi_IN" })[l]),
      images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
