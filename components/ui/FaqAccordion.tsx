"use client";
import { useState } from "react";
import type { FAQ } from "@/types";

export function FaqAccordion({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className="rounded-2xl overflow-hidden border transition-all duration-300"
            style={{
              borderColor: isOpen ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.14)",
              background:  isOpen ? "rgba(13,11,20,0.95)" : "var(--bg-card)",
              boxShadow:   isOpen ? "0 0 30px rgba(212,175,55,0.08)" : "none",
            }}
            itemScope
            itemProp="mainEntity"
            itemType="https://schema.org/Question"
          >
            <button
              className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 transition-colors duration-200 group"
              style={{ background: "transparent" }}
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${i}`}
              id={`faq-question-${i}`}
            >
              <span
                className="text-sm font-semibold leading-relaxed transition-colors duration-200"
                style={{
                  color:       isOpen ? "#D4AF37" : "#F0EAD6",
                  fontFamily:  "var(--font-cinzel)",
                }}
                itemProp="name"
              >
                {faq.question}
              </span>
              <span
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5 transition-all duration-300 text-sm font-bold"
                aria-hidden="true"
                style={{
                  background:  isOpen ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.08)",
                  color:       "#D4AF37",
                  border:      "1px solid rgba(212,175,55,0.25)",
                  transform:   isOpen ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                +
              </span>
            </button>

            <div
              id={`faq-answer-${i}`}
              role="region"
              aria-labelledby={`faq-question-${i}`}
              className="overflow-hidden transition-all duration-300"
              style={{ maxHeight: isOpen ? "600px" : "0" }}
              itemScope
              itemProp="acceptedAnswer"
              itemType="https://schema.org/Answer"
            >
              <div
                className="px-6 pb-5 text-sm leading-relaxed"
                style={{
                  color:            "var(--text-muted)",
                  borderTop:        "1px solid rgba(212,175,55,0.1)",
                  paddingTop:       "1rem",
                }}
                itemProp="text"
              >
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
