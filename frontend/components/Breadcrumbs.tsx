import Link from "next/link";
import { StructuredData } from "./StructuredData";
import { absoluteUrl } from "@/lib/seo/config";
import type { Locale } from "@/lib/types";

export function Breadcrumbs({ items, locale }: { items: { name: string; href: string }[]; locale: Locale }) {
  return <nav aria-label={locale === "es" ? "Ruta de navegación" : locale === "hi" ? "नेविगेशन पथ" : "Breadcrumb"} className="travel-container py-4 text-xs text-muted">
    <StructuredData data={{ "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.href) })) }} />
    <ol className="flex flex-wrap gap-2">{items.map((item, index) => <li key={item.href} className="flex gap-2">
      {index > 0 && <span aria-hidden="true">/</span>}
      {index === items.length - 1 ? <span aria-current="page">{item.name}</span> : <Link className="underline underline-offset-4" href={item.href}>{item.name}</Link>}
    </li>)}</ol>
  </nav>;
}
