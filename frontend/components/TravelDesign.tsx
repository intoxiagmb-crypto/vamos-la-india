import Image from "@/components/TravelImage";
import { Compass, Sparkle } from "lucide-react";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/types";

export function TravelRibbon({ locale }: { locale: Locale }) {
  const label = locale === "hi" ? "स्थानीय लोगों के साथ, अनोखी यात्राएँ" : locale === "en" ? "JOURNEYS WITH SOUL · CREATED BY LOCALS" : "VIAJES CON ALMA · CREADOS POR LOCALES";
  return (
    <div className="travel-ribbon">
      <div className="travel-ribbon-track">
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i} aria-hidden={i > 0 ? true : undefined}>
            {label}<Sparkle size={16} aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function TravelStamp({ value, label, tone = "sky", className = "" }: {
  value: string; label: string; tone?: "sky" | "petal" | "lime"; className?: string;
}) {
  return (
    <div className={`travel-stamp stamp-${tone} ${className}`}>
      <Compass size={20} strokeWidth={1.3} aria-hidden="true" />
      <strong>{value}</strong><span>{label}</span>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description, children, centered = false }: {
  eyebrow?: string; title: string; description?: string; children?: ReactNode; centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "section-heading-centered" : ""}`}>
      <div>
        {eyebrow && <p className="eyebrow"><span aria-hidden="true">✳</span> {eyebrow}</p>}
        <h2 className="display-heading">{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function PageHero({ eyebrow, title, description, image = "/images/himalaya.jpg", imageAlt = "", children }: {
  eyebrow: string; title: string; description?: string; image?: string; imageAlt?: string; children?: ReactNode;
}) {
  return (
    <section className="page-hero scallop-edge">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
      <div className="landscape-shade" />
      <div className="page-hero-content">
        <p className="eyebrow text-lime"><span aria-hidden="true">✳</span> {eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="page-hero-description">{description}</p>}
        {children}
      </div>
    </section>
  );
}
