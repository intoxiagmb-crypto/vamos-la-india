import { parseLocale } from "@/lib/types";
import { pageMetadata } from "@/lib/seo/metadata";
import { BlogIndex } from "@/features/blog/BlogContent";
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(parseLocale(locale), "blog", { image: "/images/vamos-logo.jpg" });
}
export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <BlogIndex locale={parseLocale(locale)} />;
}
