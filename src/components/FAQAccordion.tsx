"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { generateFAQSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export interface FAQItem {
  question: string;
  answer: string;
}

export function FAQAccordion({
  faqs,
  includeSchema = true,
}: {
  faqs: FAQItem[];
  includeSchema?: boolean;
}) {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleFAQ = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const schema = generateFAQSchema(faqs);

  return (
    <>
      {includeSchema && <JsonLd schema={schema} />}
      <div className="space-y-2.5">
        {faqs.map((faq, index) => {
          const isOpen = openIndices.includes(index);
          return (
            <div
              key={index}
              className={`rounded-lg border transition-colors duration-150 overflow-hidden ${
                isOpen
                  ? "border-slate-300 bg-white shadow-2xs"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-slate-900 text-sm sm:text-base">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-slate-800" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                  <div className="pt-2.5">{faq.answer}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
