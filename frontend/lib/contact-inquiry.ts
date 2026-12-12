export interface ContactInquiryValues {
  name: string;
  country: string;
  email: string;
  phone: string;
  tourSlug: string;
  travelDate: string;
  travelers: string;
  message: string;
}

type ContactErrorKey = "errName" | "errCountry" | "errEmail" | "errDate" | "errTravelers" | "errMessage";
export type ContactInquiryErrors = Partial<Record<keyof ContactInquiryValues, ContactErrorKey>>;

export function validateContactInquiry(values: ContactInquiryValues): ContactInquiryErrors {
  const errors: ContactInquiryErrors = {};
  if (!values.name.trim()) errors.name = "errName";
  if (!values.country.trim()) errors.country = "errCountry";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "errEmail";
  }
  if (values.travelDate) {
    const date = new Date(`${values.travelDate}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.travelDate) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== values.travelDate) {
      errors.travelDate = "errDate";
    }
  }
  if (values.travelers.trim()) {
    const travelers = Number(values.travelers);
    if (!Number.isInteger(travelers) || travelers < 1 || travelers > 50) errors.travelers = "errTravelers";
  }
  if (!values.message.trim()) errors.message = "errMessage";
  return errors;
}
