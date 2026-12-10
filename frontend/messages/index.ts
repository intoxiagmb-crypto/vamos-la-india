import type { Locale } from "@/lib/types";
import { enMessages } from "./en";
import { esMessages } from "./es";
import { hiMessages } from "./hi";

export function getMessages(locale: Locale) {
  if (locale === "hi") return hiMessages;
  if (locale === "en") return enMessages;
  return esMessages;
}

export type SiteMessages = typeof esMessages;
