import React from "react";
import { Cpu, Activity, Headphones, Cloud } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import type { ManagedFeatureCardItem } from "@/data/managed-ill";

const ICON_MAP = {
  cpu: Cpu,
  activity: Activity,
  headphones: Headphones,
  cloud: Cloud,
};

interface FeatureCardsProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: ManagedFeatureCardItem[];
}

export default function FeatureCards({
  eyebrow = "Key Features",
  title,
  subtitle,
  items,
}: FeatureCardsProps) {
  return (
    <section className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80">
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
              <div
                key={card.title}
                className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:border-red-200 hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 text-amitel-red border border-red-100 flex items-center justify-center mb-5 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-base font-extrabold text-amitel-navy mb-2.5">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
