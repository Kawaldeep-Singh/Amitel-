import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";
import type { ZigZagBenefitItem } from "@/data/managed-ill";

interface ZigZagBenefitsProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items: ZigZagBenefitItem[];
  crossLink?: {
    label: string;
    text: string;
    href: string;
  };
}

export default function ZigZagBenefits({
  eyebrow = "Managed Benefits",
  title = "End-to-End Network Management Built Around Your Business",
  subtitle,
  items,
  crossLink,
}: ZigZagBenefitsProps) {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          align="center"
        />

        <div className="space-y-12 sm:space-y-16">
          {items.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={item.step}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-100">
                    <ImageOrPlaceholder
                      src={item.image}
                      alt={item.alt}
                      fill
                      containerClassName="rounded-2xl"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Content Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="inline-flex items-center px-3 py-1 rounded-xl bg-red-50 border border-red-100 text-amitel-red font-mono text-xs font-extrabold mb-4">
                    {item.step}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-amitel-navy tracking-tight mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                    {item.description}
                  </p>

                  <a
                    href="#feasibility"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-amitel-red hover:text-amitel-red-dark transition-colors"
                  >
                    <span>Get a quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {crossLink && (
          <div className="mt-14 pt-8 border-t border-slate-100 text-center">
            <span className="text-sm text-slate-600 font-medium">
              {crossLink.label}{" "}
            </span>
            <Link
              href={crossLink.href}
              className="text-sm font-bold text-amitel-red hover:text-amitel-red-dark underline underline-offset-4 transition-colors"
            >
              {crossLink.text} →
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
