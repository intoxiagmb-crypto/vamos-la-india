"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import type { Locale, TourListItem, WebsiteSettingsData } from "@/lib/types";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl, logWhatsAppClick } from "@/lib/whatsapp";

interface ContactInquiryFormProps {
  locale: Locale;
  settings: WebsiteSettingsData;
  tours: TourListItem[];
}

export function ContactInquiryForm({
  locale,
  settings,
  tours,
}: ContactInquiryFormProps) {
  const t = getMessages(locale);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [tourSlug, setTourSlug] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t.contact.errName);
      return;
    }
    if (!country.trim()) {
      setError(t.contact.errCountry);
      return;
    }
    if (!message.trim()) {
      setError(t.contact.errMessage);
      return;
    }
    setError("");

    const selectedTour = tours.find((item) => item.slug === tourSlug);
    const composedExtra = [
      message.trim(),
      `${t.contact.country.replace(" *", "")}: ${country.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : "",
      phone.trim() ? `Tel: ${phone.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    const waText = buildWhatsAppMessage(settings, {
      locale,
      tourName: selectedTour?.title,
      tourCode: selectedTour?.code,
      duration: selectedTour?.duration_label,
      travelDate: travelDate.trim() || undefined,
      travelers: travelers.trim() || undefined,
      customerName: name.trim(),
      customerMessage: composedExtra,
    });

    logWhatsAppClick(selectedTour?.slug, locale, "contact-form");
    window.open(buildWhatsAppUrl(settings, waText), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-ivory rounded-xl border border-plum/30 p-6 sm:p-8 shadow-soft space-y-5"
    >
      {error && (
        <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-charcoal mb-1.5">
            {t.contact.name}
          </label>
          <input
            type="text"
            id="contact-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
          />
        </div>
        <div>
          <label htmlFor="contact-country" className="block text-xs font-semibold text-charcoal mb-1.5">
            {t.contact.country}
          </label>
          <input
            type="text"
            id="contact-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-charcoal mb-1.5">
            {t.contact.email}
          </label>
          <input
            type="email"
            id="contact-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-charcoal mb-1.5">
            {t.contact.phone}
          </label>
          <input
            type="tel"
            id="contact-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-tour" className="block text-xs font-semibold text-charcoal mb-1.5">
          {t.contact.tour}
        </label>
        <select
          id="contact-tour"
            value={tourSlug}
          onChange={(e) => setTourSlug(e.target.value)}
          className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-plum"
        >
          <option value="">{t.contact.generalOption}</option>
          {tours.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.title} ({item.duration_label})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-travelDate" className="block text-xs font-semibold text-charcoal mb-1.5">
            {t.contact.travelDate}
          </label>
          <input
            type="date"
            id="contact-travelDate"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
          />
        </div>
        <div>
          <label htmlFor="contact-travelers" className="block text-xs font-semibold text-charcoal mb-1.5">
            {t.contact.travelers}
          </label>
          <input
            type="number"
            min={1}
            max={50}
            id="contact-travelers"
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-charcoal mb-1.5">
          {t.contact.message}
        </label>
        <textarea
          rows={4}
          id="contact-message"
            value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-charcoal/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-plum"
        />
      </div>

      <p className="text-xs text-muted">{t.contact.disclaimer}</p>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 bg-plum hover:bg-plum-dark text-white py-3.5 px-6 rounded-full font-semibold text-sm shadow-md transition"
      >
        <MessageCircle className="w-4 h-4 text-lime" />
        <span>{t.contact.submit}</span>
      </button>
    </form>
  );
}
