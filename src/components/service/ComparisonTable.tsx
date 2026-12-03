import React from "react";
import { Check, X } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import type { ManagedComparisonRow } from "@/data/managed-ill";

interface ComparisonTableProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  rows: ManagedComparisonRow[];
}

export default function ComparisonTable({
  eyebrow = "Service Comparison",
  title,
  subtitle,
  rows,
}: ComparisonTableProps) {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          align="center"
        />

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80">
                <th className="w-[28%] p-5 text-xs font-extrabold text-slate-500 uppercase tracking-wider bg-slate-50/80">
                  Feature
                </th>
                <th className="w-[36%] p-5 text-xs font-extrabold text-slate-500 uppercase tracking-wider bg-slate-50/80">
                  Unmanaged ILL
                </th>
                <th className="w-[36%] p-5 bg-red-50/60 border-l border-red-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-amitel-red uppercase tracking-wider">
                      Amitel Managed ILL
                    </span>
                    <span className="text-[10px] font-extrabold uppercase bg-amitel-red text-white px-2.5 py-0.5 rounded-xl tracking-wide shadow-sm">
                      Recommended
                    </span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row, idx) => (
                <tr
                  key={row.feature}
                  className={idx % 2 === 1 ? "bg-slate-50/30" : "bg-white"}
                >
                  <td className="p-5 font-bold text-sm text-amitel-navy">
                    {row.feature}
                  </td>
                  <td className="p-5 text-sm text-slate-600 font-medium">
                    <div className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-xl bg-rose-50 border border-rose-200/70 text-rose-500 flex items-center justify-center shrink-0">
                        <X className="w-3 h-3" strokeWidth={2.5} />
                      </span>
                      <span>{row.unmanaged}</span>
                    </div>
                  </td>
                  <td className="p-5 bg-red-50/20 border-l border-red-100 text-sm text-slate-900 font-bold">
                    <div className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" strokeWidth={2.8} />
                      </span>
                      <span>{row.managed}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="lg:hidden flex flex-col gap-6">
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/70 border border-slate-200 shadow-sm">
            <div className="pb-4 mb-4 border-b border-slate-200">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 bg-slate-200/80 px-2.5 py-0.5 rounded-xl">
                Self-Managed
              </span>
              <h3 className="text-lg font-extrabold text-slate-800 mt-1.5">
                Unmanaged ILL
              </h3>
            </div>
            <div className="flex flex-col gap-3.5">
              {rows.map((row) => (
                <div key={row.feature} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">
                      {row.feature}
                    </span>
                    <span className="text-xs text-slate-700 font-medium block mt-0.5">
                      {row.unmanaged}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-amitel-red shadow-lg">
            <div className="pb-4 mb-4 border-b border-red-100">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-white bg-amitel-red px-2.5 py-0.5 rounded-xl">
                Recommended
              </span>
              <h3 className="text-lg font-extrabold text-amitel-navy mt-1.5">
                Amitel Managed ILL
              </h3>
            </div>
            <div className="flex flex-col gap-3.5">
              {rows.map((row) => (
                <div key={row.feature} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" strokeWidth={2.8} />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold text-amitel-red uppercase tracking-wide block">
                      {row.feature}
                    </span>
                    <span className="text-xs text-slate-900 font-bold block mt-0.5">
                      {row.managed}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
