"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import type { DestinationItem, Locale, TourListItem, WebsiteSettingsData } from "@/lib/types";
import { getMessages } from "@/messages";
import { TourCard } from "./TourCard";

interface TourCatalogProps {
  tours: TourListItem[];
  destinations: DestinationItem[];
  locale: Locale;
  settings: WebsiteSettingsData;
}

export function TourCatalog({
  tours,
  destinations,
  locale,
  settings,
}: TourCatalogProps) {
  const t = getMessages(locale);
  const searchParams = useSearchParams();
  const initialDest = searchParams?.get("destination") || "all";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [destination, setDestination] = useState(initialDest);
  const [duration, setDuration] = useState("all");
  const [sortBy, setSortBy] = useState("order");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const d = searchParams?.get("destination");
    setDestination(d || "all");
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = tours.filter((tour) => {
      if (q) {
        const hay = `${tour.title} ${tour.destinations_summary} ${tour.short_description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category !== "all" && tour.category !== category) return false;
      if (
        destination !== "all" &&
        !tour.destinations.some((d) => d.slug === destination)
      ) {
        return false;
      }
      if (duration === "short" && tour.days > 8) return false;
      if (duration === "medium" && (tour.days < 9 || tour.days > 11)) return false;
      if (duration === "long" && tour.days < 12) return false;
      return true;
    });

    if (sortBy === "days_asc") {
      return [...list].sort((a, b) => a.days - b.days);
    }
    if (sortBy === "days_desc") {
      return [...list].sort((a, b) => b.days - a.days);
    }
    return [...list].sort((a, b) => a.display_order - b.display_order);
  }, [tours, search, category, destination, duration, sortBy]);

  return (
    <div>
      <div id="tour-filters" className={`catalog-filters ${filtersOpen ? "is-open" : ""} bg-white rounded-xl border border-plum/20 p-4 sm:p-5 shadow-soft mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3`}>
        <div className="catalog-search relative lg:col-span-2">
          <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label={t.tours.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.tours.searchPlaceholder}
            className="w-full pl-11 pr-4 py-2.5 rounded-full border border-black/10 bg-ivory/60 text-sm focus:outline-none focus:border-charcoal"
          />
        </div>
        <button type="button" className="catalog-filter-toggle" aria-expanded={filtersOpen} aria-controls="catalog-category catalog-destination catalog-order" onClick={() => setFiltersOpen((value) => !value)}>
          <SlidersHorizontal size={18} aria-hidden="true" />{t.mobile.filters}<ChevronDown size={18} aria-hidden="true" />
        </button>

        <select
          id="catalog-category"
          aria-label={t.tours.allCategories}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-full border border-black/10 px-4 py-2.5 text-sm bg-ivory/60 focus:outline-none focus:border-charcoal"
        >
          <option value="all">{t.tours.allCategories}</option>
          <option value="cultural">{t.tours.categories.cultural}</option>
          <option value="spiritual">{t.tours.categories.spiritual}</option>
          <option value="desert">{t.tours.categories.desert}</option>
          <option value="himalaya">{t.tours.categories.himalaya}</option>
        </select>

        <select
          id="catalog-destination"
          aria-label={t.tours.allDestinations}
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="rounded-full border border-black/10 px-4 py-2.5 text-sm bg-ivory/60 focus:outline-none focus:border-charcoal"
        >
          <option value="all">{t.tours.allDestinations}</option>
          {destinations.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>

        <div id="catalog-order" className="catalog-order flex gap-2 sm:col-span-2 lg:col-span-2">
          <select
            aria-label={t.tours.allDurations}
          value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-1/2 rounded-full border border-black/10 px-3 py-2.5 text-sm bg-ivory/60 focus:outline-none focus:border-charcoal"
          >
            <option value="all">{t.tours.allDurations}</option>
            <option value="short">{t.tours.durationShort}</option>
            <option value="medium">{t.tours.durationMedium}</option>
            <option value="long">{t.tours.durationLong}</option>
          </select>
          <select
            aria-label={t.tours.sortOrder}
          value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-1/2 rounded-full border border-black/10 px-3 py-2.5 text-sm bg-ivory/60 focus:outline-none focus:border-charcoal"
          >
            <option value="order">{t.tours.sortOrder}</option>
            <option value="days_asc">{t.tours.sortDurationAsc}</option>
            <option value="days_desc">{t.tours.sortDurationDesc}</option>
          </select>
        </div>
      </div>
      <div className="catalog-results">
        <p role="status">{filtered.length} {t.mobile.results}</p>
        {(search || category !== "all" || destination !== "all" || duration !== "all" || sortBy !== "order") && <button type="button" onClick={() => { setSearch(""); setCategory("all"); setDestination("all"); setDuration("all"); setSortBy("order"); }}>{t.mobile.reset}</button>}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-plum/20 text-muted text-sm shadow-soft">
          {t.tours.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((tour) => (
            <TourCard
              key={tour.slug}
              tour={tour}
              locale={locale}
              settings={settings}
            />
          ))}
        </div>
      )}
    </div>
  );
}
