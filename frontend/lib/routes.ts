import type { Locale } from "./types";

export const locales: Locale[] = ["es", "en", "hi"];
export const routeSegments = {
  home: { es: "", en: "", hi: "" },
  tours: { es: "circuitos", en: "tours", hi: "tours" },
  destinations: { es: "destinos", en: "destinations", hi: "destinations" },
  experiences: { es: "experiencias", en: "experiences", hi: "experiences" },
  about: { es: "nosotros", en: "about", hi: "about" },
  gallery: { es: "galeria", en: "gallery", hi: "gallery" },
  contact: { es: "contacto", en: "contact", hi: "contact" },
  blog: { es: "blog", en: "blog", hi: "blog" },
  guide: { es: "guia-de-viaje", en: "travel-guide", hi: "travel-guide" },
  privacy: { es: "legal/privacidad", en: "legal/privacidad", hi: "legal/privacidad" },
  terms: { es: "legal/terminos", en: "legal/terminos", hi: "legal/terminos" },
} as const;
export type PageKey = keyof typeof routeSegments;

export function pagePath(locale: Locale, page: PageKey = "home", slug?: string) {
  return `/${[locale, routeSegments[page][locale], slug && encodeURIComponent(slug)].filter(Boolean).join("/")}`;
}

export function localizedPath(pathname: string, target: Locale) {
  const [, , segment, ...rest] = pathname.split("/");
  const key = (Object.keys(routeSegments) as PageKey[]).find(
    (page) => Object.values(routeSegments[page]).some((value) => value === segment)
  );
  if (!segment) return pagePath(target);
  if (!key) return `/${[target, segment, ...rest].join("/")}`;
  return `${pagePath(target, key)}${rest.length ? `/${rest.join("/")}` : ""}`;
}
