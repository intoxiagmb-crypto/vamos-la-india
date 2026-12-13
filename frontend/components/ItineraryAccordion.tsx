"use client";

import { useId, useState } from "react";
import { Building2, Car, ChevronDown, MapPin, Utensils } from "lucide-react";
import type { ItineraryDayItem, Locale } from "@/lib/types";
import { getMessages } from "@/messages";

interface ItineraryAccordionProps {
  days: ItineraryDayItem[];
  locale: Locale;
}

export function ItineraryAccordion({ days, locale }: ItineraryAccordionProps) {
  const t = getMessages(locale);
  const id = useId();
  const [openDays, setOpenDays] = useState<number[]>(
    days.length > 0 ? [days[0].day_number] : []
  );

  const toggleDay = (dayNumber: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNumber)
        ? prev.filter((d) => d !== dayNumber)
        : [...prev, dayNumber]
    );
  };

  const expandAll = () => setOpenDays(days.map((d) => d.day_number));
  const collapseAll = () => setOpenDays([]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
          {t.tourDetail.itinerary}
        </h2>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={expandAll}
            className="min-h-11 px-3.5 py-2 rounded-full border border-plum/40 text-plum hover:bg-plum hover:text-white transition"
          >
            {t.tourDetail.expandAll}
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="min-h-11 px-3.5 py-2 rounded-full border border-charcoal/15 text-muted hover:text-charcoal transition"
          >
            {t.tourDetail.collapseAll}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {days.map((day) => {
          const isOpen = openDays.includes(day.day_number);
          return (
            <div
              key={day.id}
              className="bg-white rounded-xl border border-plum/25 overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleDay(day.day_number)}
                aria-expanded={isOpen}
                aria-controls={`${id}-${day.day_number}`}
                className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-ivory/60 transition"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="shrink-0 px-3 py-1 rounded-full bg-plum text-white text-xs font-semibold tracking-wide">
                    {t.tourDetail.dayPrefix} {String(day.day_number).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-base sm:text-lg font-bold text-charcoal break-words">
                      {day.title}
                    </h3>
                    {(day.start_destination || day.end_destination) && (
                      <p className="text-xs text-muted flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-plum shrink-0" />
                        <span>
                          {day.start_destination}
                          {day.end_destination && day.end_destination !== day.start_destination
                            ? ` → ${day.end_destination}`
                            : ""}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-plum shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div id={`${id}-${day.day_number}`} hidden={!isOpen} className="px-5 sm:px-6 pb-6 pt-2 border-t border-ivory space-y-4">
                  <p className="text-sm sm:text-base text-charcoal/90 leading-relaxed">
                    {day.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    {day.transportation && (
                      <div className="bg-ivory rounded-xl p-3 text-xs">
                        <span className="font-semibold text-plum flex items-center gap-1.5 mb-1">
                          <Car className="w-3.5 h-3.5 text-plum" />
                          {t.tourDetail.transport}
                        </span>
                        <span className="text-charcoal/85">{day.transportation}</span>
                      </div>
                    )}
                    {day.accommodation && day.accommodation !== "—" && (
                      <div className="bg-ivory rounded-xl p-3 text-xs">
                        <span className="font-semibold text-plum flex items-center gap-1.5 mb-1">
                          <Building2 className="w-3.5 h-3.5 text-plum" />
                          {t.tourDetail.accommodation}
                        </span>
                        <span className="text-charcoal/85">{day.accommodation}</span>
                      </div>
                    )}
                    {day.meals && day.meals !== "—" && (
                      <div className="bg-ivory rounded-xl p-3 text-xs">
                        <span className="font-semibold text-plum flex items-center gap-1.5 mb-1">
                          <Utensils className="w-3.5 h-3.5 text-plum" />
                          {t.tourDetail.meals}
                        </span>
                        <span className="text-charcoal/85">{day.meals}</span>
                      </div>
                    )}
                  </div>
                </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
