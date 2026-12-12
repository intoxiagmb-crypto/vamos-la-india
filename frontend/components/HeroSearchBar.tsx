"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import type { DestinationItem, Locale } from "@/lib/types";

interface HeroSearchBarProps {
  locale: Locale;
  destinations: DestinationItem[];
}

export function HeroSearchBar({ locale, destinations }: HeroSearchBarProps) {
  const router = useRouter();
  const [selectedDest, setSelectedDest] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("2");

  const isHi = locale === "hi";
  const isEn = locale === "en";
  const toursBase = locale === "es" ? `/${locale}/circuitos` : `/${locale}/tours`;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (selectedDest) qs.set("destination", selectedDest);
    if (travelDate) qs.set("date", travelDate);
    if (travelers) qs.set("travelers", travelers);
    const query = qs.toString();
    router.push(query ? `${toursBase}?${query}` : toursBase);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="hero-search p-3 lg:pl-7 lg:pr-3 lg:py-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 items-center"
    >
      <div className="flex items-center gap-3 px-3 py-1.5 lg:border-r border-black/10">
        <MapPin className="w-4 h-4 text-plum shrink-0" />
        <div className="min-w-0 flex-1">
          <label htmlFor="hero-destination" className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
            {isHi ? "गंतव्य" : isEn ? "Destination" : "Destino"}
          </label>
          <select
            id="hero-destination"
            value={selectedDest}
            onChange={(e) => setSelectedDest(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-charcoal focus:outline-none cursor-pointer"
          >
            <option value="">{isHi ? "कहाँ जाना है?" : isEn ? "Where to?" : "¿A dónde viajar?"}</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3 px-3 py-1.5 lg:border-r border-black/10">
        <Calendar className="w-4 h-4 text-plum shrink-0" />
        <div className="min-w-0 flex-1">
          <label htmlFor="hero-date" className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
            {isHi ? "यात्रा तिथि" : isEn ? "Date" : "Fecha"}
          </label>
          <input
            id="hero-date"
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-charcoal focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 px-3 py-1.5">
        <Users className="w-4 h-4 text-plum shrink-0" />
        <div className="min-w-0 flex-1">
          <label htmlFor="hero-travelers" className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
            {isHi ? "यात्री" : isEn ? "Travelers" : "Viajeros"}
          </label>
          <select
            id="hero-travelers"
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-charcoal focus:outline-none cursor-pointer"
          >
            <option value="1">1 {isHi ? "यात्री" : isEn ? "traveler" : "viajero"}</option>
            <option value="2">2 {isHi ? "यात्री" : isEn ? "travelers" : "viajeros"}</option>
            <option value="4">4 {isHi ? "यात्री" : isEn ? "travelers" : "viajeros"}</option>
            <option value="6+">6+ {isHi ? "यात्री" : isEn ? "travelers" : "viajeros"}</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-charcoal hover:bg-plum text-white px-6 py-4 rounded-full font-bold text-sm inline-flex items-center justify-center gap-2 transition shadow-sm"
      >
        <span>{isHi ? "पैकेज खोजें" : isEn ? "Explore tours" : "Explorar circuitos"}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
