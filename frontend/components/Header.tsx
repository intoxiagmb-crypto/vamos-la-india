"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, ChevronRight, Globe, Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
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
    const dialog = dialogRef.current;
    if (!mobileOpen || !dialog) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1200px)");
    const onResize = () => { if (desktop.matches) setMobileOpen(false); };
    desktop.addEventListener("change", onResize);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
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
        <nav className="header-links" aria-label={t.mobile.navigation}>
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
          <nav className="header-links !flex-none" aria-label={t.mobile.moreInfo}>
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
          <label className="mobile-language">
            <Globe size={16} aria-hidden="true" />
            <span className="sr-only">{t.mobile.language}</span>
            <select value={locale} onChange={(event) => router.push(switchLocalePath(event.target.value as Locale))}>
              <option value="es" lang="es">ES</option>
              <option value="en" lang="en">EN</option>
              <option value="hi" lang="hi">हिन्दी</option>
            </select>
          </label>
          <button type="button" aria-label={t.mobile.openMenu} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(true)}>
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog ref={dialogRef} id="mobile-navigation" className="mobile-menu" aria-labelledby="mobile-menu-title" onClose={() => setMobileOpen(false)}
        onClick={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.target === event.currentTarget && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) setMobileOpen(false);
        }}>
        <div className="mobile-menu-heading">
          <h2 id="mobile-menu-title">{t.mobile.menu}</h2>
          <button type="button" onClick={() => setMobileOpen(false)} aria-label={t.mobile.closeMenu} autoFocus><X size={22} aria-hidden="true" /></button>
        </div>
        <nav className="mobile-menu-links" aria-label={t.mobile.navigation}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} aria-current={active(item.href) ? "page" : undefined}><span>{item.label}</span><ChevronRight size={18} aria-hidden="true" /></Link>
          ))}
        </nav>
        <div className="mobile-menu-languages" aria-label={t.mobile.language}>
          {(["es", "en", "hi"] as const).map((language) => <Link key={language} href={switchLocalePath(language)} lang={language} aria-current={locale === language ? "true" : undefined} onClick={() => setMobileOpen(false)}>{language === "es" ? "Español" : language === "en" ? "English" : "हिन्दी"}</Link>)}
        </div>
        <div className="mobile-menu-contact">
          <Link href={contactBase} onClick={() => setMobileOpen(false)}>{t.mobile.planTrip}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" onClick={() => { logWhatsAppClick(undefined, locale, "mobile-header"); setMobileOpen(false); }}>
            <WhatsAppIcon className="h-5 w-5 shrink-0" />{t.nav.whatsappCta}
          </a>
        </div>
      </dialog>
    </header>
  );
}
