"use client";

import { trackEvent } from "@/lib/analytics";
import { useId, useRef, useState } from "react";
import type { FormEvent, InputHTMLAttributes } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { Locale, TourListItem, WebsiteSettingsData } from "@/lib/types";
import { validateContactInquiry } from "@/lib/contact-inquiry";
import type { ContactInquiryErrors, ContactInquiryValues } from "@/lib/contact-inquiry";
import { getMessages } from "@/messages";
import { buildWhatsAppMessage, buildWhatsAppUrl, logWhatsAppClick } from "@/lib/whatsapp";

interface ContactInquiryFormProps {
  locale: Locale;
  settings: WebsiteSettingsData;
  tours: TourListItem[];
}

const initialValues: ContactInquiryValues = {
  name: "", country: "", email: "", phone: "", tourSlug: "", travelDate: "", travelers: "", message: "",
};

export function ContactInquiryForm({ locale, settings, tours }: ContactInquiryFormProps) {
  const t = getMessages(locale).contact;
  const canEnquire = buildWhatsAppUrl(settings, "", locale).startsWith("https://wa.me/");
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactInquiryValues>(initialValues);
  const [errors, setErrors] = useState<ContactInquiryErrors>({});

  function update(field: keyof ContactInquiryValues, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContactInquiry(values);
    for (const field of ["travelDate", "travelers"] as const) {
      const input = formRef.current?.elements.namedItem(field) as HTMLInputElement | null;
      if (input?.validity.badInput) nextErrors[field] = field === "travelDate" ? "errDate" : "errTravelers";
    }
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      (formRef.current?.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      return;
    }

    const selectedTour = tours.find((item) => item.slug === values.tourSlug);
    const composedExtra = [
      values.message.trim(),
      `${t.countryLabel}: ${values.country.trim()}`,
      values.email.trim() ? `${t.emailLabel}: ${values.email.trim()}` : "",
      values.phone.trim() ? `${t.phoneLabel}: ${values.phone.trim()}` : "",
    ].filter(Boolean).join("\n");
    const dateLocale = locale === "hi" ? "hi-IN" : locale === "es" ? "es-ES" : "en-GB";
    const travelDate = values.travelDate
      ? new Intl.DateTimeFormat(dateLocale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${values.travelDate}T00:00:00Z`))
      : undefined;
    const message = buildWhatsAppMessage(settings, {
      locale,
      tourName: selectedTour?.title,
      tourCode: selectedTour?.code,
      duration: selectedTour?.duration_label,
      travelDate,
      travelers: values.travelers.trim() || undefined,
      customerName: values.name.trim(),
      customerMessage: composedExtra,
    });

    const target = buildWhatsAppUrl(settings, message, locale);
    if (!target.startsWith("https://wa.me/")) return;
    trackEvent("contact_form_submit", { language: locale, tour_slug: selectedTour?.slug, source: "contact-form" });
    trackEvent("whatsapp_click", { language: locale, tour_slug: selectedTour?.slug, source: "contact-form" });
    logWhatsAppClick(selectedTour?.slug, locale, "contact-form");
    window.open(target, "_blank", "noopener,noreferrer");
  }

  function fieldError(field: keyof ContactInquiryValues) {
    const key = errors[field];
    return key ? <p id={`${id}-${field}-error`} className="inquiry-error" role="alert">{t[key]}</p> : null;
  }

  function inputField(
    field: Exclude<keyof ContactInquiryValues, "tourSlug" | "message">,
    label: string,
    options: InputHTMLAttributes<HTMLInputElement> = {},
  ) {
    return (
      <div className="inquiry-field">
        <label htmlFor={`${id}-${field}`}>
          {label} {options.required ? <span aria-hidden="true">*</span> : <span className="inquiry-optional">({t.optional})</span>}
        </label>
        <input
          {...options}
          id={`${id}-${field}`}
          name={field}
          value={values[field]}
          onChange={(event) => update(field, event.target.value)}
          aria-invalid={!!errors[field]}
          aria-describedby={errors[field] ? `${id}-${field}-error` : undefined}
        />
        {fieldError(field)}
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate lang={locale} className="inquiry-form" aria-labelledby={`${id}-title`}>
      <div className="inquiry-form-heading">
        <h3 id={`${id}-title`}>{t.formTitle}</h3>
        <p>{t.formIntro}</p>
        <p className="inquiry-required-note">{t.requiredNote}</p>
      </div>

      <fieldset className="inquiry-group">
        <legend><span aria-hidden="true">01</span>{t.personalDetails}</legend>
        <div className="inquiry-fields">
          {inputField("name", t.name, { required: true, autoComplete: "name", placeholder: t.namePlaceholder })}
          {inputField("country", t.country, { required: true, autoComplete: "country-name", placeholder: t.countryPlaceholder })}
          {inputField("email", t.email, { type: "email", autoComplete: "email", placeholder: t.emailPlaceholder })}
          {inputField("phone", t.phone, { type: "tel", autoComplete: "tel", placeholder: t.phonePlaceholder })}
        </div>
      </fieldset>

      <fieldset className="inquiry-group">
        <legend><span aria-hidden="true">02</span>{t.tripDetails}</legend>
        <div className="inquiry-field inquiry-tour">
          <label htmlFor={`${id}-tourSlug`}>{t.tour} <span className="inquiry-optional">({t.optional})</span></label>
          <div className="inquiry-select">
            <select id={`${id}-tourSlug`} name="tourSlug" value={values.tourSlug} onChange={(event) => update("tourSlug", event.target.value)}>
              <option value="">{t.generalOption}</option>
              {tours.map((tour) => <option key={tour.slug} value={tour.slug}>{tour.title} ({tour.duration_label})</option>)}
            </select>
            <ChevronDown size={17} aria-hidden="true" />
          </div>
        </div>
        <div className="inquiry-fields">
          {inputField("travelDate", t.travelDate, { type: "date", lang: locale })}
          {inputField("travelers", t.travelers, { type: "number", inputMode: "numeric", min: 1, max: 50, step: 1, placeholder: t.travelersPlaceholder })}
        </div>
        <div className="inquiry-field inquiry-message">
          <label htmlFor={`${id}-message`}>{t.message} <span aria-hidden="true">*</span></label>
          <textarea id={`${id}-message`} name="message" required rows={4} value={values.message}
            placeholder={t.messagePlaceholder} onChange={(event) => update("message", event.target.value)}
            aria-invalid={!!errors.message} aria-describedby={errors.message ? `${id}-message-error` : undefined} />
          {fieldError("message")}
        </div>
      </fieldset>

      <div className="inquiry-submit-area">
        <button type="submit" disabled={!canEnquire} className="inquiry-submit disabled:opacity-50">
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>{t.submit}</span>
          <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
        </button>
        <p>{t.disclaimer}</p>
        {!canEnquire && <p role="status">{locale === "es" ? "Las consultas por WhatsApp no están disponibles en este momento." : locale === "hi" ? "अभी WhatsApp पर पूछताछ उपलब्ध नहीं है।" : "WhatsApp enquiries are currently unavailable."}</p>}
      </div>
    </form>
  );
}
