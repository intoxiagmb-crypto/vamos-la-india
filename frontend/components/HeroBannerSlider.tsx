"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "@/components/TravelImage";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import type { Locale } from "@/lib/types";
import { TravelStamp } from "./TravelDesign";
import { getMessages } from "@/messages";

interface SlideCopy {
  eyebrow: string;
  line1: string;
  line2: string;
  description: string;
  location: string;
  cta: string;
}

interface BannerSlide {
  id: string;
  image: string;
  hrefSlug?: string;
  stampValue: string;
  es: SlideCopy;
  en: SlideCopy;
  hi: SlideCopy;
}

const SLIDES: BannerSlide[] = [
  {
    id: "himalaya-nepal",
    image: "/images/himalaya.jpg",
    hrefSlug: "triangulo-de-oro-nepal",
    stampValue: "01",
    es: {
      eyebrow: "INDIA & NEPAL · CON OJOS LOCALES",
      line1: "VIAJA MÁS ALLÁ",
      line2: "DE LO IMAGINADO.",
      description:
        "Historias, lugares y encuentros que no caben en una guía. Descubre India y Nepal con quienes los llaman hogar.",
      location: "HIMALAYA, NEPAL",
      cta: "EXPLORAR CIRCUITOS",
    },
    en: {
      eyebrow: "INDIA & NEPAL · WITH LOCAL EYES",
      line1: "TRAVEL BEYOND",
      line2: "IMAGINATION.",
      description:
        "Stories, sacred valleys, and encounters beyond any guidebook. Discover India and Nepal with those who call them home.",
      location: "HIMALAYAS, NEPAL",
      cta: "EXPLORE TOURS",
    },
    hi: {
      eyebrow: "भारत और नेपाल · स्थानीय नज़र से",
      line1: "सफ़र कुछ",
      line2: "अलग हो जाए।",
      description:
        "नई कहानियाँ, अनोखी जगहें और दिल से जुड़े अनुभव। भारत और नेपाल को जानें, उन लोगों के साथ जो इन्हें अपना घर कहते हैं।",
      location: "हिमालय, नेपाल",
      cta: "टूर पैकेज देखें",
    },
  },
  {
    id: "taj-mahal-agra",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1800&q=85",
    hrefSlug: "triangulo-de-oro",
    stampValue: "02",
    es: {
      eyebrow: "MARAVILLA DEL MUNDO · AGRA",
      line1: "AMANECER EN",
      line2: "MÁRMOL ETERNO.",
      description:
        "Contempla el incomparable Taj Mahal al alba y recorre la grandeza mogol del Tríangulo Dorado.",
      location: "TAJ MAHAL, AGRA",
      cta: "VER TRÍANGULO DORADO",
    },
    en: {
      eyebrow: "WONDER OF THE WORLD · AGRA",
      line1: "DAWN IN",
      line2: "ETERNAL MARBLE.",
      description:
        "Witness the incomparable Taj Mahal at sunrise and explore the Mughal grandeur of the Golden Triangle.",
      location: "TAJ MAHAL, AGRA",
      cta: "VIEW GOLDEN TRIANGLE",
    },
    hi: {
      eyebrow: "विश्व का अजूबा · आगरा",
      line1: "संगमरमर में",
      line2: "अमर सवेरा।",
      description:
        "सूर्योदय के समय अतुलनीय ताजमहल का दर्शन करें और स्वर्ण त्रिभुज की मुगल विरासत को करीब से जानें।",
      location: "ताजमहल, आगरा",
      cta: "स्वर्ण त्रिभुज देखें",
    },
  },
  {
    id: "jaipur-pink-city",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1800&q=85",
    hrefSlug: "real-rajasthan",
    stampValue: "03",
    es: {
      eyebrow: "LA CIUDAD ROSADA · RAJASTÁN",
      line1: "PALACIOS, COLOR",
      line2: "Y REALEZA.",
      description:
        "Sube en elefante al Fuerte Amber, admira el Palacio de los Vientos y descubre la primera ciudad planificada de la India.",
      location: "JAIPUR, RAJASTÁN",
      cta: "DESCUBRIR RAJASTÁN",
    },
    en: {
      eyebrow: "THE PINK CITY · RAJASTHAN",
      line1: "PALACES, COLOR",
      line2: "& ROYALTY.",
      description:
        "Ascend Amber Fort, admire Hawa Mahal, and explore India's first planned royal capital.",
      location: "JAIPUR, RAJASTHAN",
      cta: "DISCOVER RAJASTHAN",
    },
    hi: {
      eyebrow: "गुलाबी शहर · राजस्थान",
      line1: "महल, रंग",
      line2: "और शाही शान।",
      description:
        "आमेर किले की सैर करें, हवा महल निहारें और भारत के पहले नियोजित शाही शहर जयपुर को जानें।",
      location: "जयपुर, राजस्थान",
      cta: "राजस्थान देखें",
    },
  },
  {
    id: "varanasi-ganges",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1800&q=85",
    hrefSlug: "triangulo-de-oro-varanasi",
    stampValue: "04",
    es: {
      eyebrow: "RIBERAS SAGRADAS · VARANASI",
      line1: "ESPIRITUALIDAD",
      line2: "JUNTO AL GANGES.",
      description:
        "Navega al amanecer frente a los venerados Ghats y vive la ceremonia nocturna Aarti entre cantos y lámparas de fuego.",
      location: "VARANASI, RÍO GANGES",
      cta: "VIAJAR A VARANASI",
    },
    en: {
      eyebrow: "SACRED RIVERBANKS · VARANASI",
      line1: "TIMELESS",
      line2: "SPIRITUALITY.",
      description:
        "Glide along the Ganges at dawn past ancient Ghats and witness the evening Ganga Aarti ceremony.",
      location: "VARANASI, GANGES",
      cta: "EXPLORE VARANASI",
    },
    hi: {
      eyebrow: "पावन गंगा तट · वाराणसी",
      line1: "गंगा की लहरों पर",
      line2: "अमर आध्यात्म।",
      description:
        "प्रातःकालीन नौका विहार करें और संध्या के समय मंत्रोच्चार व दीपों से सजी गंगा आरती का अनुभव लें।",
      location: "वाराणसी, गंगा घाट",
      cta: "वाराणसी यात्रा देखें",
    },
  },
  {
    id: "jaisalmer-desert",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1800&q=85",
    hrefSlug: "majestuoso-rajasthan",
    stampValue: "05",
    es: {
      eyebrow: "DESIERTO DE THAR · JAISALMER",
      line1: "DUNAS DORADAS",
      line2: "EN CAMEL SAFARI.",
      description:
        "Adéntrate en la ciudad fortificada viva más antigua de Rajastán y cabalga en camello bajo cielos infinitos.",
      location: "JAISALMER, THAR",
      cta: "VER SAFARI DE CAMELLO",
    },
    en: {
      eyebrow: "THAR DESERT · JAISALMER",
      line1: "GOLDEN DUNES",
      line2: "BY CAMEL SAFARI.",
      description:
        "Explore Rajasthan's oldest living desert citadel and ride across golden Thar dunes at sunset.",
      location: "JAISALMER, THAR",
      cta: "VIEW CAMEL SAFARI",
    },
    hi: {
      eyebrow: "थार मरुस्थल · जैसलमेर",
      line1: "सुनहरे टीलों में",
      line2: "ऊँट सफारी।",
      description:
        "राजस्थान के सबसे प्राचीन जीवंत सोनार किले को देखें और थार के सुनहरे रेगिस्तान में सूर्यास्त का आनंद लें।",
      location: "जैसलमेर, थार",
      cta: "ऊँट सफारी देखें",
    },
  },
  {
    id: "udaipur-lakes",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1800&q=85",
    hrefSlug: "real-rajasthan",
    stampValue: "06",
    es: {
      eyebrow: "CIUDAD DE LOS LAGOS · UDAIPUR",
      line1: "REFLEJOS REALES",
      line2: "SOBRE EL AGUA.",
      description:
        "Navega por el lago Pichola, pasea por Saheliyon ki Bari y disfruta de danzas tradicionales en Bagore ki Haveli.",
      location: "UDAIPUR, RAJASTÁN",
      cta: "EXPLORAR UDAIPUR",
    },
    en: {
      eyebrow: "CITY OF LAKES · UDAIPUR",
      line1: "ROYAL PALACES",
      line2: "ON THE WATER.",
      description:
        "Cruise across Lake Pichola, stroll through Saheliyon ki Bari, and enjoy folk dances at Bagore ki Haveli.",
      location: "UDAIPUR, RAJASTHAN",
      cta: "EXPLORE UDAIPUR",
    },
    hi: {
      eyebrow: "झीलों की नगरी · उदयपुर",
      line1: "जल पर तैरते",
      line2: "शाही महल।",
      description:
        "पिछोला झील में नौका विहार करें, सहेलियों की बाड़ी घूमें और बागोर की हवेली में लोक नृत्य देखें।",
      location: "उदयपुर, राजस्थान",
      cta: "उदयपुर देखें",
    },
  },
  {
    id: "kerala-backwaters",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1800&q=85",
    hrefSlug: "grandes-templos-con-playas",
    stampValue: "07",
    es: {
      eyebrow: "SUR DE LA INDIA · KERALA",
      line1: "REMANSOS VERDES",
      line2: "Y TEMPLOS MILENARIOS.",
      description:
        "Duerme en una casa flotante tradicional por el lago Vembanad tras recorrer los grandes templos drávidas de Tamil Nadu.",
      location: "ALLEPPEY, KERALA",
      cta: "VER SUR DE LA INDIA",
    },
    en: {
      eyebrow: "SOUTH INDIA · KERALA",
      line1: "TROPICAL BACKWATERS",
      line2: "& ANCIENT TEMPLES.",
      description:
        "Spend a night aboard a traditional houseboat on Vembanad Lake after exploring Tamil Nadu's Dravidian temples.",
      location: "ALLEPPEY, KERALA",
      cta: "VIEW SOUTH INDIA",
    },
    hi: {
      eyebrow: "दक्षिण भारत · केरल",
      line1: "शांत बैकवाटर्स और",
      line2: "प्राचीन मंदिर।",
      description:
        "तमिलनाडु के भव्य मंदिरों के दर्शन के बाद अलेप्पी की वेम्बनाड झील में पारंपरिक हाउसबोट का आनंद लें।",
      location: "अलेप्पी, केरल",
      cta: "दक्षिण भारत देखें",
    },
  },
  {
    id: "ranthambore-tigers",
    image:
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1800&q=85",
    hrefSlug: "safari-de-los-tigres",
    stampValue: "08",
    es: {
      eyebrow: "VIDA SALVAJE · RANTHAMBORE",
      line1: "TRAS LA HUELLA",
      line2: "DEL TIGRE REAL.",
      description:
        "Combina el Tríangulo Dorado con safaris en Jeep o Canter por los bosques salvajes del Parque Nacional de Ranthambore.",
      location: "RANTHAMBORE, INDIA",
      cta: "VER SAFARI DE TIGRES",
    },
    en: {
      eyebrow: "WILD INDIA · RANTHAMBORE",
      line1: "ON THE TRAIL",
      line2: "OF BENGAL TIGERS.",
      description:
        "Pair the Golden Triangle with Jeep or Canter safaris through the wild forests of Ranthambore National Park.",
      location: "RANTHAMBORE, INDIA",
      cta: "VIEW TIGER SAFARI",
    },
    hi: {
      eyebrow: "वन्यजीव रोमांच · रणथंभौर",
      line1: "जंगल में",
      line2: "बाघों की दहाड़।",
      description:
        "स्वर्ण त्रिभुज के साथ रणथंभौर राष्ट्रीय उद्यान में जीप या कैंटर सफारी का रोमांच अनुभव करें।",
      location: "रणथंभौर, भारत",
      cta: "बाघ सफारी देखें",
    },
  },
  {
    id: "amritsar-golden-temple",
    image:
      "https://images.unsplash.com/photo-1588096344356-9b497caeeb64?auto=format&fit=crop&w=1800&q=85",
    hrefSlug: "triangulo-de-oro-amritsar",
    stampValue: "09",
    es: {
      eyebrow: "ESPIRITUALIDAD SIJ · PUNJAB",
      line1: "EL RESPLANDOR DEL",
      line2: "TEMPLO DORADO.",
      description:
        "Vive la serenidad y hospitalidad del sagrado Templo Dorado de Amritsar en un viaje por el norte de la India.",
      location: "AMRITSAR, PUNJAB",
      cta: "VER TOUR CON AMRITSAR",
    },
    en: {
      eyebrow: "SIKH SPIRITUALITY · PUNJAB",
      line1: "RADIANCE OF THE",
      line2: "GOLDEN TEMPLE.",
      description:
        "Experience the serenity and timeless hospitality of Amritsar's sacred Golden Temple.",
      location: "AMRITSAR, PUNJAB",
      cta: "VIEW AMRITSAR TOUR",
    },
    hi: {
      eyebrow: "सिख आध्यात्मिकता · पंजाब",
      line1: "स्वर्ण मंदिर की",
      line2: "दिव्य आभा।",
      description:
        "अमृतसर के पावन स्वर्ण मंदिर की शांत आध्यात्मिकता और भक्ति का प्रत्यक्ष अनुभव करें।",
      location: "अमृतसर, पंजाब",
      cta: "अमृतसर पैकेज देखें",
    },
  },
  {
    id: "old-delhi-chandni-chowk",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1800&q=85",
    hrefSlug: "descubrir-esencia-de-la-india",
    stampValue: "10",
    es: {
      eyebrow: "CORAZÓN MILENARIO · DELHI",
      line1: "COLORES, RICKSHAWS",
      line2: "E HISTORIA VIVA.",
      description:
        "Recorre Chandni Chowk, Jama Masjid y los monumentos de Nueva Delhi en el punto de partida de cada gran travesía.",
      location: "DELHI, INDIA",
      cta: "EXPLORAR CIRCUITOS",
    },
    en: {
      eyebrow: "MILLENNIAL CAPITAL · DELHI",
      line1: "COLORS, RICKSHAWS",
      line2: "& LIVING HISTORY.",
      description:
        "Ride through Chandni Chowk, visit Jama Masjid, and explore New Delhi's iconic boulevards.",
      location: "DELHI, INDIA",
      cta: "EXPLORE TOURS",
    },
    hi: {
      eyebrow: "सहस्राब्दी राजधानी · दिल्ली",
      line1: "रंग, रिक्शा और",
      line2: "जीवंत इतिहास।",
      description:
        "चांदनी चौक की गलियों में रिक्शा की सवारी करें, जामा मस्जिद और नई दिल्ली के भव्य स्मारकों को देखें।",
      location: "दिल्ली, भारत",
      cta: "टूर पैकेज देखें",
    },
  },
];

export function HeroBannerSlider({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const t = getMessages(locale).mobile;

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  const current = SLIDES[index];
  const copy = current[locale] || current.es;
  const toursBase = locale === "es" ? `/${locale}/circuitos` : `/${locale}/tours`;
  const ctaHref = current.hrefSlug ? `${toursBase}/${current.hrefSlug}` : toursBase;

  const goPrev = () => { setPaused(true); setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length); };
  const goNext = () => { setPaused(true); setIndex((prev) => (prev + 1) % SLIDES.length); };

  return (
    <section
      className="home-hero scallop-edge overflow-hidden"
      aria-roledescription="carousel"
      aria-label={t.carousel}
      onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
      onTouchEnd={(event) => {
        if (!touchStart.current) return;
        const dx = event.changedTouches[0].clientX - touchStart.current.x;
        const dy = event.changedTouches[0].clientY - touchStart.current.y;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx < 0) goNext(); else goPrev(); }
        touchStart.current = null;
      }}
    >
      {/* Animated Ken Burns Background */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 1.15, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            fill
            sizes="100vw"
            quality={60}
            priority={index === 0}
            src={current.image}
            alt={copy.location}
            fetchPriority={index === 0 ? "high" : "auto"}
            decoding="async"
            className="w-full h-full object-cover"
          />
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.07 }}
            transition={{ duration: 5.5, ease: "linear" }}
            className="absolute inset-0 pointer-events-none"
          />
        </motion.div>
      </AnimatePresence>

      <div className="landscape-shade" />

      {/* Decorative Travel Stamps */}
      <TravelStamp
        value={current.stampValue}
        label={
          locale === "hi"
            ? "10 अद्भुत झलकियाँ"
            : locale === "en"
            ? "10 WORLDS · ONE INDIA"
            : "10 DESTINOS · UN VIAJE"
        }
        className="hero-stamp-top"
      />
      <TravelStamp
        value="नमस्ते"
        label={
          locale === "hi"
            ? "दिल से स्वागत"
            : locale === "en"
            ? "WELCOME TO INDIA"
            : "BIENVENIDO A INDIA"
        }
        tone="petal"
        className="hero-stamp-bottom [&_strong]:!text-2xl"
      />

      {/* Animated Center Copy */}
      <div className="hero-copy">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${current.id}-${locale}`}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}
          >
            <p className="eyebrow">
              <span aria-hidden="true">✳</span> {copy.eyebrow}
            </p>
            <h1 className="hero-title">
              <span>{copy.line1}</span>
              <span>{copy.line2}</span>
            </h1>
            <p className="hero-description">{copy.description}</p>
            <Link href={ctaHref} className="hero-action">
              <span>{copy.cta}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Left/Right Slide Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label={t.previous}
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 hover:bg-white/90 text-white hover:text-charcoal backdrop-blur-md border border-white/30 items-center justify-center transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label={t.next}
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 hover:bg-white/90 text-white hover:text-charcoal backdrop-blur-md border border-white/30 items-center justify-center transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Interactive 10-Slide Progress Pills */}
      <div className="hero-pagination">
        {SLIDES.map((s, idx) => {
          const active = idx === index;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => { setPaused(true); setIndex(idx); }}
              aria-label={`${t.slide} ${idx + 1}: ${s[locale].location}`}
              aria-current={active ? "true" : undefined}
              className="hero-dot"
            ><span /></button>
          );
        })}
        <span className="ml-2 text-[10px] font-bold tracking-widest text-white/90 whitespace-nowrap">
          {String(index + 1).padStart(2, "0")} / {SLIDES.length}
        </span>
      </div>
      <div className="hero-mobile-controls">
        <button type="button" onClick={goPrev} aria-label={t.previous}><ChevronLeft size={20} aria-hidden="true" /></button>
        <span aria-live={paused ? "polite" : "off"}>{index + 1} / {SLIDES.length}</span>
        <button type="button" onClick={goNext} aria-label={t.next}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>
      {!reducedMotion && <button type="button" className="hero-pause" onClick={() => setPaused((value) => !value)} aria-label={paused ? t.play : t.pause}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>}

      <div className="hero-location">
        <MapPin size={13} /> {copy.location}
      </div>
      <a href="#explore" className="hero-scroll">
        {locale === "hi"
          ? "आगे देखें"
          : locale === "en"
          ? "KEEP EXPLORING"
          : "SIGUE EXPLORANDO"}
        <ArrowDown size={15} />
      </a>
    </section>
  );
}
