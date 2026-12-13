import Link from "next/link";
import { ArrowUpRight, ArrowLeft, BookOpen } from "lucide-react";
import type { Locale } from "@/lib/types";
import { pagePath } from "@/lib/routes";
import { getTours } from "@/lib/api";
import { blogCopy, blogPublished, getBlogPosts, readingMinutes } from "@/lib/blog";
import type { BlogPost } from "@/lib/blog/types";
import { blogArticleSchema, blogCollectionSchema } from "@/lib/blog/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { StructuredData } from "@/components/StructuredData";

function Published({ locale, post }: { locale: Locale; post: BlogPost }) {
  const t = blogCopy[locale];
  return <div className="journal-meta"><span>{t.published} <time dateTime={blogPublished}>{new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${blogPublished}T00:00:00Z`))}</time></span><span>{readingMinutes(post)} {t.minutes}</span></div>;
}
function BlogCard({ post, locale, index }: { post: BlogPost; locale: Locale; index: number }) {
  const t = blogCopy[locale];
  return <article className={`journal-card journal-tone-${post.category}`} id={`topic-${post.category}`}>
    <div className="journal-card-top"><span>{t.categories[post.category]}</span><span className="journal-number" aria-hidden="true">0{index + 1}</span></div>
    <h3><Link href={pagePath(locale, "blog", post.slug)}>{post.title}</Link></h3>
    <p>{post.description}</p>
    <div className="journal-card-bottom"><span>{readingMinutes(post)} {t.minutes}</span><Link href={pagePath(locale, "blog", post.slug)} aria-label={`${t.read}: ${post.title}`}>{t.read}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
  </article>;
}
export function BlogIndex({ locale }: { locale: Locale }) {
  const t = blogCopy[locale];
  const posts = getBlogPosts(locale);
  return <div className="journal">
    <StructuredData data={blogCollectionSchema(posts, locale, t.title)} />
    <div className="journal-masthead travel-container"><p className="eyebrow">VAMOS A LA INDIA / {t.eyebrow}</p><div className="journal-heading-row"><h1>{t.title}</h1><p>{t.intro}</p></div>
      <nav className="journal-topics" aria-label={t.articles}>{posts.map((post) => <a key={post.category} href={`#topic-${post.category}`}>{t.categories[post.category]}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</nav>
    </div>
    <Breadcrumbs locale={locale} items={[{ name: t.home, href: pagePath(locale) }, { name: t.nav, href: pagePath(locale, "blog") }]} />
    <div className="travel-container">
      <section className="journal-feature" aria-labelledby="journal-feature-title"><div className="journal-feature-art" aria-hidden="true"><div className="journal-arch"><span>INDIA</span><strong>10</strong><span>VAMOS A LA INDIA</span></div></div><div className="journal-feature-copy"><p className="eyebrow">{t.featured} / {t.categories.companies}</p><h2 id="journal-feature-title">{posts[0].title}</h2><p>{posts[0].takeaway}</p><Published locale={locale} post={posts[0]} /><Link className="travel-button travel-button-plum" href={pagePath(locale, "blog", posts[0].slug)}>{t.read}<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
      <section className="journal-library" aria-labelledby="journal-library-title"><div className="journal-section-heading"><h2 id="journal-library-title">{t.articles}</h2><BookOpen aria-hidden="true" /></div><div className="journal-grid">{posts.map((post, index) => <BlogCard key={post.slug} post={post} locale={locale} index={index} />)}</div></section>
      <BlogCta locale={locale} />
    </div>
  </div>;
}
function BlogCta({ locale }: { locale: Locale }) {
  const t = blogCopy[locale];
  return <aside className="journal-cta"><div><p className="eyebrow">VAMOS A LA INDIA · DELHI</p><h2>{t.ctaTitle}</h2><p>{t.ctaBody}</p></div><Link className="travel-button travel-button-lime" href={pagePath(locale, "contact")}>{t.contact}<ArrowUpRight size={18} aria-hidden="true" /></Link></aside>;
}
export async function BlogArticle({ locale, post }: { locale: Locale; post: BlogPost }) {
  const t = blogCopy[locale];
  const destination = post.category === "agra" ? "agra" : post.category === "rajasthan" ? "rajasthan" : undefined;
  const tours = (await getTours(locale, destination ? { destination } : undefined)).filter((tour) => tour.available_locales?.includes(locale)).slice(0, 3);
  const sources = [...new Map(post.items.flatMap((item) => item.source ? [[item.source.url, item.source] as const] : [])).values()];
  const related = getBlogPosts(locale).filter((entry) => entry.slug !== post.slug);
  return <div className={`journal journal-article journal-tone-${post.category}`}>
    <StructuredData data={blogArticleSchema(post, locale)} />
    <header className="journal-article-header travel-container"><Link className="journal-back" href={pagePath(locale, "blog")}><ArrowLeft size={16} aria-hidden="true" />{t.back}</Link><p className="eyebrow">{t.categories[post.category]}</p><h1>{post.title}</h1><p className="journal-deck">{post.description}</p><div className="journal-byline"><Link href={pagePath(locale, "about")}>{t.byline}</Link><Published locale={locale} post={post} /></div></header>
    <Breadcrumbs locale={locale} items={[{ name: t.home, href: pagePath(locale) }, { name: t.nav, href: pagePath(locale, "blog") }, { name: post.title, href: pagePath(locale, "blog", post.slug) }]} />
    <div className="travel-container journal-reading-layout">
      <aside className="journal-contents"><nav aria-label={t.contents}><h2>{t.contents}</h2><ol>{post.items.map((item, index) => <li key={item.title}><a href={`#point-${index + 1}`}>{item.title}</a></li>)}</ol><a href="#planning">{post.planning.title}</a><a href="#questions">{t.questions}</a></nav></aside>
      <article className="journal-prose">
        <aside className="journal-takeaway"><h2>{t.takeaway}</h2><p>{post.takeaway}</p></aside>
        {post.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <details className="journal-method" open><summary>{t.method}</summary><p>{post.methodology}</p></details>
        <div className="journal-points">{post.items.map((item, index) => <section className="journal-point" id={`point-${index + 1}`} key={item.title}><div className="journal-point-heading"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h2>{item.title}</h2></div><p>{item.body}</p>{item.source && <a className="journal-source" href={item.source.url} rel="noopener noreferrer">{t.source}: {item.title}<ArrowUpRight size={14} aria-hidden="true" /></a>}</section>)}</div>
        <section id="planning" className="journal-planning"><h2>{post.planning.title}</h2><p>{post.planning.body}</p><Link href={pagePath(locale, "guide")}>{t.guide}<ArrowUpRight size={16} aria-hidden="true" /></Link></section>
        <section id="questions" className="journal-questions"><h2>{t.questions}</h2>{post.questions.map((item) => <details key={item.question} open><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
        {(sources.length > 0 || post.category === "rajasthan") && <section className="journal-sources"><h2>{t.sources}</h2><ul>{sources.map((source) => <li key={source.url}><a href={source.url} rel="noopener noreferrer">{new URL(source.url).hostname.replace(/^www\./, "")}</a></li>)}{post.category === "rajasthan" && <li><a href="https://www.tourism.rajasthan.gov.in/tourist-destinations.html">{t.destinationSource}</a></li>}</ul></section>}
        <section className="journal-tour-links"><h2>{t.tours}</h2><ul>{tours.map((tour) => <li key={tour.slug}><Link href={pagePath(locale, "tours", tour.slug)}>{tour.title}<ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}</ul><div>{destination && <Link href={pagePath(locale, "destinations", destination)}>{t.destination}</Link>}<Link href={pagePath(locale, "tours")}>{t.allTours}</Link></div></section>
      </article>
    </div>
    <div className="travel-container"><BlogCta locale={locale} /><section className="journal-library" aria-labelledby="related-title"><div className="journal-section-heading"><h2 id="related-title">{t.related}</h2></div><div className="journal-grid journal-grid-related">{related.map((entry, index) => <BlogCard key={entry.slug} post={entry} locale={locale} index={index} />)}</div></section></div>
  </div>;
}
