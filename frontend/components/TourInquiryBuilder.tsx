"use client";

import { useState } from "react";
import Image from "@/components/TravelImage";
import { Check, MessageCircle, Plus } from "lucide-react";
import type { AddonItem, Locale, TourDetailItem, WebsiteSettingsData } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl, logWhatsAppClick } from "@/lib/whatsapp";

interface TourInquiryBuilderProps {
  tour: TourDetailItem;
  locale: Locale;
  settings: WebsiteSettingsData;
}

export function TourInquiryBuilder({
  tour,
  locale,
  settings,
}: TourInquiryBuilderProps) {
  const t = getMessages(locale);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [extraMessage, setExtraMessage] = useState("");

  const toggleAddon = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedNames = tour.addons
    .filter((a) => selectedIds.includes(a.id))
    .map((a) => a.name);

  const previewMessage = buildWhatsAppMessage(settings, {
    locale,
    tourName: tour.title,
    tourCode: tour.code,
    duration: tour.duration_label,
    travelDate: travelDate.trim() || undefined,
    travelers: travelers.trim() || undefined,
    selectedAddons: selectedNames,
    customerName: customerName.trim() || undefined,
    customerMessage: extraMessage.trim() || undefined,
  });

  const waUrl = buildWhatsAppUrl(settings, previewMessage, locale);

  const formatAddonPrice = (addon: AddonItem) => {
    if (!addon.price) return t.tourDetail.consultPrice;
    return `${addon.currency} ${addon.price}`;
  };

  return (
    <div className="space-y-10">
      {tour.addons.length > 0 && (
        <section id="addons" className="scroll-mt-24">
          <div className="mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-2">
              {t.tourDetail.addonsTitle}
            </h2>
            <p className="text-sm text-muted max-w-3xl">
              {t.tourDetail.addonsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tour.addons.map((addon) => {
              const isSelected = selectedIds.includes(addon.id);
              return (
                <div
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  role="checkbox"
                  aria-label={addon.name}
                  aria-checked={isSelected}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleAddon(addon.id);
                    }
                  }}
                  className={`cursor-pointer rounded-2xl border p-4 flex gap-4 transition ${
                    isSelected
                      ? "bg-plum/5 border-plum shadow-sm"
                      : "bg-white border-plum/25 hover:border-plum"
                  }`}
                >
                  <div className="relative w-16 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-ivory">
                    <Image
                      src={addon.image || "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=400&q=80"}
                      alt={addon.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-base text-charcoal leading-snug">
                        {addon.name}
                      </h3>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                          isSelected
                            ? "bg-plum text-white"
                            : "bg-ivory text-plum border border-plum/30"
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>{t.tourDetail.selected}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>{t.tourDetail.selectAddon}</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-muted mt-1 line-clamp-2">
                      {addon.description}
                    </p>
                    <div className="mt-auto pt-2 flex items-center justify-between text-xs">
                      <span className="font-semibold text-plum">
                        {formatAddonPrice(addon)}
                      </span>
                      {addon.duration && (
                        <span className="text-muted">{addon.duration}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="bg-petal/25 rounded-xl border border-plum/30 p-6 sm:p-8 shadow-sm">
        <h2 className="font-serif text-2xl font-bold text-charcoal mb-1">
          {t.tourDetail.inquiryTitle}
        </h2>
        <p className="text-sm text-muted mb-6">{t.tourDetail.inquirySubtitle}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label htmlFor="inquiry-yourName" className="block text-xs font-semibold text-charcoal mb-1.5">
              {t.tourDetail.yourName}
            </label>
            <input
              type="text"
              id="inquiry-yourName"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
            />
          </div>
          <div>
            <label htmlFor="inquiry-travelDate" className="block text-xs font-semibold text-charcoal mb-1.5">
              {t.tourDetail.travelDate}
            </label>
            <input
              type="date"
              id="inquiry-travelDate"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
            />
          </div>
          <div>
            <label htmlFor="inquiry-travelers" className="block text-xs font-semibold text-charcoal mb-1.5">
              {t.tourDetail.travelers}
            </label>
            <input
              type="number"
              min={1}
              max={50}
              placeholder="2"
              id="inquiry-travelers"
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
            />
          </div>
        </div>

        <div className="mb-5">
          <label htmlFor="inquiry-extraMessage" className="block text-xs font-semibold text-charcoal mb-1.5">
            {t.tourDetail.extraMessage}
          </label>
          <textarea
            rows={2}
            id="inquiry-extraMessage"
              value={extraMessage}
            onChange={(e) => setExtraMessage(e.target.value)}
            className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
          />
        </div>

        <div className="bg-ivory rounded-xl p-4 mb-5 border border-plum/20">
          <p className="text-[11px] uppercase tracking-wider font-semibold text-plum mb-2">
            {t.tourDetail.messagePreview}
          </p>
          <pre className="whitespace-pre-wrap font-sans text-xs text-charcoal/85 leading-relaxed">
            {previewMessage}
          </pre>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-muted max-w-md">{t.tourDetail.inquiryNote}</p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-tour-slug={tour.slug}
            data-inquiry-source="tour-detail-builder"
            onClick={() => { if (waUrl.startsWith("https://wa.me/")) logWhatsAppClick(tour.slug, locale, "tour-detail-builder"); }}
            className="inline-flex items-center justify-center gap-2 bg-plum hover:bg-plum-dark text-white px-7 py-3.5 rounded-full font-semibold text-sm shadow-md transition shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-lime" />
            <span>{t.tourDetail.sendWhatsapp}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
