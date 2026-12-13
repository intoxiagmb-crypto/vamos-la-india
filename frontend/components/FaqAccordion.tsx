"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/lib/types";

export function FaqAccordion({ faqs }: { faqs: FAQItem[] }) {
  const id = useId();
  const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className="bg-white rounded-xl border border-plum/20 overflow-hidden shadow-soft"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              aria-controls={`${id}-${faq.id}`}
              className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-ivory/60 transition"
            >
              <span className="font-serif font-semibold text-base sm:text-lg text-charcoal">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-plum shrink-0 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div id={`${id}-${faq.id}`} hidden={!isOpen} className="px-6 pb-5 pt-1 text-sm text-muted leading-relaxed border-t border-ivory">
                {faq.answer}
              </div>
          </div>
        );
      })}
    </div>
  );
}
