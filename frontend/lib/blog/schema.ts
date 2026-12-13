import type { Locale } from "@/lib/types";
import { pagePath } from "@/lib/routes";
import { absoluteUrl, BRAND } from "@/lib/seo/config";
import { organizationId, websiteId } from "@/lib/seo/schema";
import { blogPublished } from "./index";
import type { BlogPost } from "./types";

export function blogArticleSchema(post: BlogPost, locale: Locale) {
  const url = absoluteUrl(pagePath(locale, "blog", post.slug));
  return {
    "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${url}#article`,
    url, headline: post.title, description: post.description, inLanguage: locale,
    datePublished: blogPublished, dateModified: blogPublished,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@type": "Blog", "@id": `${absoluteUrl(pagePath(locale, "blog"))}#blog` },
    author: { "@type": "Organization", "@id": organizationId, name: BRAND, url: absoluteUrl(pagePath(locale, "about")) },
    publisher: { "@id": organizationId },
    citation: [...new Set(post.items.flatMap((item) => item.source ? [item.source.url] : [])), ...(post.category === "rajasthan" ? ["https://www.tourism.rajasthan.gov.in/tourist-destinations.html"] : [])],
  };
}
export function blogCollectionSchema(posts: BlogPost[], locale: Locale, title: string) {
  const url = absoluteUrl(pagePath(locale, "blog"));
  return {
    "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${url}#webpage`, url, name: title, inLanguage: locale,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@type": "Blog", "@id": `${url}#blog`, name: title, blogPost: posts.map((post) => ({ "@type": "BlogPosting", "@id": `${absoluteUrl(pagePath(locale, "blog", post.slug))}#article`, url: absoluteUrl(pagePath(locale, "blog", post.slug)), headline: post.title, inLanguage: locale })) },
  };
}
