"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import type { ServiceFaqItem } from "@/data/ill";

interface ServiceFaqProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items: ServiceFaqItem[];
  bgClass?: string;
}

export default function ServiceFaq({
  eyebrow = "FAQ",
  title = "Frequently Asked Questions",
  subtitle,
  items,
  bgClass = "bg-amitel-bg",
}: ServiceFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className={`py-16 sm:py-24 ${bgClass} border-b border-slate-200/80 relative`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
            align="center"
          />

          <div className="flex flex-col gap-3.5 sm:gap-4">
            {items.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl transition-all duration-200 overflow-hidden border ${
                    isOpen
                      ? "bg-red-50/20 border-red-200/90 shadow-sm"
                      : "bg-white border-slate-200/80 hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5 pr-4">
                      <span className="text-xs font-mono font-bold text-slate-400 shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-sm sm:text-base font-bold transition-colors leading-snug ${
                          isOpen
                            ? "text-amitel-red"
                            : "text-amitel-navy group-hover:text-amitel-red"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "bg-amitel-red text-white rotate-180"
                          : "bg-slate-100 text-slate-500 group-hover:bg-red-50 group-hover:text-amitel-red"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-red-100/60">
                      <div className="pt-3.5">{faq.answer}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 sm:mt-12 text-center">
            <Button variant="primary" href="#feasibility">
              <span>Get a Free Quote</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
