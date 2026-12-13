import type { MetadataRoute } from "next";
import { INDEXABLE, absoluteUrl } from "@/lib/seo/config";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: { userAgent: "*", disallow: "/" } };
  const disallow = ["/api/", "/admin/"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: "OAI-SearchBot", allow: "/", disallow },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
