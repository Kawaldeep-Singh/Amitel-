import React from "react";
import Link from "next/link";
import { Gauge, ShieldCheck, Zap, Activity } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";
import type { BenefitCardItem } from "@/data/ill";

const ICON_MAP = {
  gauge: Gauge,
  shield: ShieldCheck,
  zap: Zap,
  activity: Activity,
};

interface BenefitCardsProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items: BenefitCardItem[];
  crossLink?: {
    label: string;
    text: string;
    href: string;
  };
}

export default function BenefitCards({
  eyebrow = "Key Advantages",
  title = "Enterprise Connectivity Built for Uninterrupted Operations",
  subtitle,
  items,
  crossLink,
}: BenefitCardsProps) {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((card) => {
            const Icon = ICON_MAP[card.iconName];
            return (
              <article
                key={card.title}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-200 flex flex-col relative"
              >
                {/* Media & Overlapping Icon Badge */}
                <div className="relative w-full">
                  <div className="relative h-40 w-full overflow-hidden rounded-t-2xl bg-slate-100">
                    <ImageOrPlaceholder
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {/* Overlapping Icon Badge */}
                  <div className="absolute -bottom-5 left-6 w-12 h-12 rounded-xl bg-white shadow-md p-1 flex items-center justify-center z-20 ring-4 ring-white">
                    <div className="w-full h-full rounded-xl bg-red-50 flex items-center justify-center text-amitel-red">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 pt-9 flex-1 flex flex-col">
                  <h3 className="font-extrabold text-amitel-navy text-base mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {crossLink && (
          <div className="mt-10 text-center">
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
