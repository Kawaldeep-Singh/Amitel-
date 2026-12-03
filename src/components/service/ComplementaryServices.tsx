import React from "react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";
import type { ComplementaryServiceItem } from "@/data/ill";

interface ComplementaryServicesProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: ComplementaryServiceItem[];
}

export default function ComplementaryServices({
  eyebrow = "Complimentary Services",
  title,
  subtitle,
  items,
}: ComplementaryServicesProps) {
  return (
    <section className="bg-amitel-dark text-white py-16 sm:py-24 border-y border-slate-800/90 relative overflow-hidden">
      <div className="absolute inset-0 network-dots-bg opacity-70 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[320px] bg-amitel-red/10 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          dark
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="bg-slate-900/75 border border-slate-800/90 hover:border-red-500/50 rounded-2xl p-6 flex flex-col items-center text-center backdrop-blur-md transition-all duration-200 hover:bg-slate-900"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-800/80 border border-slate-700/70 mb-5 shrink-0">
                <ImageOrPlaceholder
                  src={item.image}
                  alt={item.alt}
                  fill
                  darkFallback
                  containerClassName="rounded-xl"
                  sizes="80px"
                />
              </div>

              <h3 className="text-base font-bold text-white mb-2">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
