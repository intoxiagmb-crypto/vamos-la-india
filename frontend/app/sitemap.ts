import type { MetadataRoute } from "next";
import { getDestinations, getTours } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const [tours, destinations] = await Promise.all([
    getTours("es"),
    getDestinations("es"),
  ]);

  const staticRoutes = [
    "/es",
    "/en",
    "/hi",
    "/es/circuitos",
    "/en/tours",
    "/hi/tours",
    "/es/destinos",
    "/en/destinations",
    "/hi/destinations",
    "/es/experiencias",
    "/en/experiences",
    "/hi/experiences",
    "/es/nosotros",
    "/en/about",
    "/hi/about",
    "/es/galeria",
    "/en/gallery",
    "/hi/gallery",
    "/es/contacto",
    "/en/contact",
    "/hi/contact",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "/es" || route === "/hi" ? 1.0 : 0.8,
  }));

  for (const tour of tours) {
    entries.push(
      {
        url: `${siteUrl}/es/circuitos/${tour.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: `${siteUrl}/en/tours/${tour.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: `${siteUrl}/hi/tours/${tour.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      }
    );
  }

  for (const dest of destinations) {
    entries.push(
      {
        url: `${siteUrl}/es/destinos/${dest.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      },
      {
        url: `${siteUrl}/hi/destinations/${dest.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      }
    );
  }

  return entries;
}
