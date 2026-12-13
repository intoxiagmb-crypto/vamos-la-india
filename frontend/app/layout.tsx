import type { Metadata } from "next";
import { headers } from "next/headers";
import { BRAND, SITE_URL, INDEXABLE } from "@/lib/seo/config";
import localFont from "next/font/local";
import "@/styles/globals.css";

const playfair = localFont({
  src: "./fonts/fraunces-latin.woff2",
  weight: "100 900",
  adjustFontFallback: "Times New Roman",
  variable: "--font-display",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  adjustFontFallback: "Arial",
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: BRAND, template: `%s | ${BRAND}` },
  applicationName: BRAND,
  robots: { index: INDEXABLE, follow: true },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = (await headers()).get("x-site-locale") || "es";
  return (
    <html lang={locale} className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="antialiased bg-[#FFF9EF] text-[#30213F] font-sans">
        {children}
      </body>
    </html>
  );
}
