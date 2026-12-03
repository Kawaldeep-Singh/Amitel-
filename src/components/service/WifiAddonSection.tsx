import React from "react";
import { LayoutTemplate, BarChart3, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";
import type { WifiAddonCardItem } from "@/data/managed-ill";

const ICON_MAP = {
  layout: LayoutTemplate,
  barChart: BarChart3,
  users: Users,
};

interface WifiAddonSectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  cards: WifiAddonCardItem[];
}

export default function WifiAddonSection({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  cards,
}: WifiAddonSectionProps) {
  return (
    <section className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* 3 Cards */}
          <div className="lg:col-span-7 space-y-4">
            {cards.map((card) => {
              const Icon = ICON_MAP[card.iconName];
              return (
                <div
                  key={card.title}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-amitel-red border border-red-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-amitel-navy mb-1.5">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Side Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-100">
              <ImageOrPlaceholder
                src={image}
                alt={imageAlt}
                fill
                containerClassName="rounded-2xl"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 text-center">
          <Button variant="secondary" href="/#solutions">
            <span>Explore Managed Office Wi-Fi</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
