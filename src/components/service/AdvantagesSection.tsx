import React from "react";
import { Check, X } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";
import type { AdvantageItem, MiniComparisonRow } from "@/data/ill";

interface AdvantagesSectionProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  advantages: AdvantageItem[];
  image: string;
  imageAlt: string;
  miniComparison: MiniComparisonRow[];
}

export default function AdvantagesSection({
  eyebrow = "Advantages",
  title,
  subtitle,
  advantages,
  image,
  imageAlt,
  miniComparison,
}: AdvantagesSectionProps) {
  return (
    <section className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          align="center"
        />

        {/* Advantage Cards + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            {advantages.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm flex items-start gap-4"
              >
                <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-100 text-amitel-red font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-amitel-navy mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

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

        {/* 3-Row Mini Comparison Table */}
        <div className="mt-12 rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden max-w-4xl mx-auto">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amitel-navy">
              Broadband vs Leased Line
            </span>
            <span className="text-[11px] font-semibold text-amitel-red">
              At a glance
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="p-4">Feature</th>
                  <th className="p-4">Broadband</th>
                  <th className="p-4 bg-red-50/60 text-amitel-red border-l border-red-100">
                    Amitel Leased Line
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {miniComparison.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-4 font-bold text-amitel-navy">{row.feature}</td>
                    <td className="p-4 text-slate-600">
                      <span className="inline-flex items-center gap-2">
                        <X className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span>{row.broadband}</span>
                      </span>
                    </td>
                    <td className="p-4 font-bold text-slate-900 bg-red-50/20 border-l border-red-100">
                      <span className="inline-flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{row.leasedLine}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}
