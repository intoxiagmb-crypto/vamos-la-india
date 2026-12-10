"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";
import type { Locale, WebsiteSettingsData } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl, logWhatsAppClick } from "@/lib/whatsapp";

interface HeaderProps {
  locale: Locale;
  settings: WebsiteSettingsData;
}

export function Header({ locale, settings }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const t = getMessages(locale);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const base = `/${locale}`;
  const toursBase = locale === "es" ? `${base}/circuitos` : `${base}/tours`;
  const destBase = locale === "es" ? `${base}/destinos` : `${base}/destinations`;
  const expBase = locale === "es" ? `${base}/experiencias` : `${base}/experiences`;
  const aboutBase = locale === "es" ? `${base}/nosotros` : `${base}/about`;
  const galleryBase = locale === "es" ? `${base}/galeria` : `${base}/gallery`;
  const contactBase = locale === "es" ? `${base}/contacto` : `${base}/contact`;

  const navItems = [
    { label: t.nav.home, href: base },
    { label: t.nav.about, href: aboutBase },
    { label: t.nav.tours, href: toursBase },
    { label: t.nav.destinations, href: destBase },
    { label: t.nav.experiences, href: expBase },
    { label: t.nav.gallery, href: galleryBase },
    { label: t.nav.contact, href: contactBase },
  ];

  const switchLocalePath = (targetLocale: Locale) => {
    const routeMap: Record<string, string> = {
      circuitos: "tours",
      tours: "circuitos",
      destinos: "destinations",
      destinations: "destinos",
      experiencias: "experiences",
      experiences: "experiencias",
      nosotros: "about",
      about: "nosotros",
      galeria: "gallery",
      gallery: "galeria",
      contacto: "contact",
      contact: "contacto",
    };
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 0) return `/${targetLocale}`;
    parts[0] = targetLocale;
    if (parts[1] && routeMap[parts[1]]) {
      if ((targetLocale === "hi" || targetLocale === "en") && ["circuitos", "destinos", "experiencias", "nosotros", "galeria", "contacto"].includes(parts[1])) {
        parts[1] = routeMap[parts[1]];
      } else if (targetLocale === "es" && ["tours", "destinations", "experiences", "about", "gallery", "contact"].includes(parts[1])) {
        parts[1] = routeMap[parts[1]];
      }
    }
    return `/${parts.join("/")}`;
  };

  const waUrl = buildWhatsAppUrl(
    settings,
    buildWhatsAppMessage(settings, { locale })
  );

  const isLegal = pathname.includes("/legal/");
  const active = (href: string) => href === base ? pathname === base : pathname.startsWith(href);

  return (
    <header className={`site-header ${scrolled || mobileOpen ? "is-solid" : isLegal ? "is-paper" : ""}`}>
      <div className="header-inner">
        <nav className="header-links" aria-label={locale === "hi" ? "मुख्य नेविगेशन" : "Navegación principal"}>
          {navItems.filter((item) => [toursBase, destBase, expBase].includes(item.href)).map((item) => (
            <Link key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined}>{item.label}</Link>
          ))}
        </nav>
        <Link href={base} className="brand-wordmark" aria-label={settings.brand_name || t.brand}>
          <img
            src={settings.logo_url || "/images/vamos-logo-transparent.png"}
            alt={settings.brand_name || t.brand}
            className="h-14 sm:h-[72px] w-auto object-contain drop-shadow-sm"
          />
        </Link>
        <div className="header-actions">
          <nav className="header-links !flex-none" aria-label={locale === "hi" ? "और जानकारी" : "Más información"}>
            <Link href={aboutBase} aria-current={active(aboutBase) ? "page" : undefined}>{t.nav.about}</Link>
            <Link href={galleryBase} aria-current={active(galleryBase) ? "page" : undefined}>{t.nav.gallery}</Link>
          </nav>
          <div className="header-language">
            <Globe size={13} aria-hidden="true" />
            <Link href={switchLocalePath("es")} aria-current={locale === "es" ? "true" : undefined} lang="es">ES</Link>
            <span aria-hidden="true">/</span>
            <Link href={switchLocalePath("en")} aria-current={locale === "en" ? "true" : undefined} lang="en">EN</Link>
            <span aria-hidden="true">/</span>
            <Link href={switchLocalePath("hi")} aria-current={locale === "hi" ? "true" : undefined} lang="hi">हिन्दी</Link>
          </div>
          <Link href={contactBase} className="travel-button travel-button-light !px-4 !py-3 !text-[10px]">
            {locale === "hi" ? "यात्रा की योजना बनाएं" : locale === "en" ? "PLAN YOUR TRIP" : "PLANEA TU VIAJE"}<ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="mobile-controls">
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <Link href={switchLocalePath("es")} className={locale === "es" ? "underline" : "opacity-75"} onClick={() => setMobileOpen(false)}>ES</Link>
            <span aria-hidden="true">/</span>
            <Link href={switchLocalePath("en")} className={locale === "en" ? "underline" : "opacity-75"} onClick={() => setMobileOpen(false)}>EN</Link>
            <span aria-hidden="true">/</span>
            <Link href={switchLocalePath("hi")} className={locale === "hi" ? "underline" : "opacity-75"} onClick={() => setMobileOpen(false)}>हिन्दी</Link>
          </div>
          <button type="button" aria-label={mobileOpen ? (locale === "hi" ? "मेनू बंद करें" : "Cerrar menú") : (locale === "hi" ? "मेनू खोलें" : "Abrir menú")} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((prev) => !prev)}>
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label={locale === "hi" ? "मोबाइल नेविगेशन" : "Navegación móvil"}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} aria-current={active(item.href) ? "page" : undefined}>{item.label}</Link>
          ))}
          <a href={waUrl} target="_blank" rel="noopener noreferrer" onClick={() => { logWhatsAppClick(undefined, locale, "mobile-header"); setMobileOpen(false); }}>
            {t.nav.whatsappCta} ↗
          </a>
        </nav>
      )}
    </header>
  );
}
