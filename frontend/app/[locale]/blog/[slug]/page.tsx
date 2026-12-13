import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { parseLocale } from "@/lib/types";
import { pageMetadata } from "@/lib/seo/metadata";
import { blogPublished, getBlogPost } from "@/lib/blog";
import { BlogArticle } from "@/features/blog/BlogContent";
type Props = { params: Promise<{ locale: string; slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = parseLocale(raw);
  const post = getBlogPost(locale, slug);
  if (!post) notFound();
  const metadata = pageMetadata(locale, "blog", { title: post.title, description: post.description, slug, image: "/images/vamos-logo.jpg" });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article", publishedTime: blogPublished, modifiedTime: blogPublished } };
}
export default async function ArticlePage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = parseLocale(raw);
  const post = getBlogPost(locale, slug);
  if (!post) notFound();
  return <BlogArticle locale={locale} post={post} />;
}
