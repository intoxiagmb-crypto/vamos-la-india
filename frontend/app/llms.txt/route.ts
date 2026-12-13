import { absoluteUrl, BRAND, INDEXABLE } from "@/lib/seo/config";
import { locales, pagePath } from "@/lib/routes";

export function GET() {
  const lines = [`# ${BRAND}`, "", "> Cultural tours in India and Nepal. Published itineraries are proposals; availability and services require written confirmation.", "", "## Planning and tours", ""];
  for (const locale of locales) {
    for (const page of ["home", "guide", "blog", "tours", "destinations", "contact"] as const) {
      lines.push(`- [${locale}: ${page}](${absoluteUrl(pagePath(locale, page))})`);
    }
  }
  lines.push("", "This file is a navigation aid. The linked pages and their current canonical, language and indexing metadata are authoritative. It does not grant permission for restricted content or guarantee search inclusion.");
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": INDEXABLE ? "index, follow" : "noindex, nofollow" } });
}
