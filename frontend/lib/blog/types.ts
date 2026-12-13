import type { Locale } from "@/lib/types";
export type BlogCategory = "companies" | "planning" | "rajasthan" | "agra";
export type BlogPost = {
  slug: string;
  category: BlogCategory;
  title: string;
  description: string;
  intro: string[];
  takeaway: string;
  methodology: string;
  items: { title: string; body: string; source?: { label: string; url: string } }[];
  planning: { title: string; body: string };
  questions: { question: string; answer: string }[];
};
export type BlogTranslations = Record<Locale, BlogPost[]>;
