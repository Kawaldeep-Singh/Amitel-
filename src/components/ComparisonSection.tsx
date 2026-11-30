"use client";

import React from "react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

interface ComparisonRow {
  feature: string;
  featureDesc: string;
  broadband: string;
  amitel: string;
}

const COMPARISON_DATA: ComparisonRow[] = [
  {
    feature: "Bandwidth",
    featureDesc: "Contention ratio & line sharing",
    broadband: "Shared (1:30 to 1:50 contention ratio)",
    amitel: "Dedicated 1:1 (unshared reserved pipe)",
  },
  {
    feature: "Speed",
    featureDesc: "Upload & download performance",
    broadband: "Asymmetric (upload capped at 10-20%)",
    amitel: "100% Symmetrical (equal upload & download)",
  },
  {
    feature: "Uptime SLA",
    featureDesc: "Contractual uptime commitment",
    broadband: "None (best-effort, zero uptime guarantee)",
    amitel: "Guaranteed Contractual SLA (up to 99.9%)",
  },
  {
    feature: "Support",
    featureDesc: "Technical assistance & resolution time",
    broadband: "Standard (call center queues & IVR trees)",
    amitel: "24/7 Priority Support (direct L2/L3 engineers)",
  },
  {
    feature: "Static IP",
    featureDesc: "IPv4 address allocation for business",
    broadband: "Extra cost / Dynamic IP only",
    amitel: "Included free (usable static IPv4 pool)",
  },
  {
    feature: "Best for",
    featureDesc: "Ideal operational environment",
    broadband: "Home & casual small usage",
    amitel: "Business-critical operations, offices & IT",
  },
];

export default function ComparisonSection() {
  return (
    <section className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80" id="comparison">
      <Container>
        {/* Section Header */}
        <SectionHeader
          eyebrow="Technical Comparison"
          title={
            <>
              Leased Line vs Broadband: <span className="text-amitel-red">What&apos;s the Difference?</span>
            </>
          }
          subtitle="Compare dedicated enterprise connectivity with retail broadband to choose the right network foundation for your business."
          align="center"
        />

        {/* ======================================================== */}
        {/* DESKTOP VIEW: 3-COLUMN COMPARISON TABLE (lg and up)      */}
        {/* ======================================================== */}
        <div className="hidden lg:block bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80">
                <th className="w-[28%] p-5 text-xs font-extrabold text-slate-500 uppercase tracking-wider bg-slate-50/80">
                  Feature
                </th>
                <th className="w-[36%] p-5 text-xs font-extrabold text-slate-500 uppercase tracking-wider bg-slate-50/80">
                  Broadband
                </th>
                <th className="w-[36%] p-5 bg-red-50/60 border-l border-red-100 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-amitel-red uppercase tracking-wider">
                      Amitel Internet Leased Line
                    </span>
                    <span className="text-[10px] font-extrabold uppercase bg-amitel-red text-white px-2 py-0.5 rounded-full tracking-wide shadow-sm">
                      ENTERPRISE GRADE
                    </span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPARISON_DATA.map((row, idx) => (
                <tr
                  key={row.feature}
                  className={`hover:bg-slate-50/50 transition-colors ${
                    idx % 2 === 1 ? "bg-slate-50/30" : "bg-white"
                  }`}
                >
                  {/* Column 1: Feature */}
                  <td className="p-5 align-middle">
                    <div className="font-bold text-sm text-slate-900 leading-snug">
                      {row.feature}
                    </div>
                    <div className="text-xs text-slate-500 font-normal mt-0.5">
                      {row.featureDesc}
                    </div>
                  </td>

                  {/* Column 2: Broadband (Weakness with Muted Red Cross) */}
                  <td className="p-5 align-middle">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-rose-50 border border-rose-200/70 text-rose-500 flex items-center justify-center shrink-0 text-xs font-black">
                        ✕
                      </div>
                      <span className="text-sm text-slate-600 font-medium">
                        {row.broadband}
                      </span>
                    </div>
                  </td>

                  {/* Column 3: Amitel (Highlight with Accent & Green Checkmark) */}
                  <td className="p-5 align-middle bg-red-50/20 border-l border-red-100">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0 text-xs font-black">
                        ✓
                      </div>
                      <span className="text-sm text-slate-900 font-bold">
                        {row.amitel}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ======================================================== */}
        {/* MOBILE VIEW: STACKED COMPARISON CARDS (< lg screens)     */}
        {/* ======================================================== */}
        <div className="lg:hidden flex flex-col gap-6">
          {/* Mobile Card 1: Standard Broadband */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/70 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 bg-slate-200/80 px-2 py-0.5 rounded">
                  CONSUMER / HOME GRADE
                </span>
                <h3 className="text-lg font-extrabold text-slate-800 mt-1">
                  Retail Broadband
                </h3>
              </div>
            </div>

            <div className="flex flex-col gap-3.5">
              {COMPARISON_DATA.map((row) => (
                <div key={row.feature} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-rose-50 border border-rose-200/80 text-rose-500 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">
                    ✕
                  </div>
                  <div className="flex-1">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">
                      {row.feature}
                    </span>
                    <span className="text-xs text-slate-700 font-medium leading-relaxed block mt-0.5">
                      {row.broadband}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Card 2: Amitel Internet Leased Line (Highlighted) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-amitel-red shadow-lg shadow-red-500/10 relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-red-100">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-white bg-amitel-red px-2.5 py-0.5 rounded-full shadow-sm">
                  RECOMMENDED FOR BUSINESS
                </span>
                <h3 className="text-lg font-extrabold text-amitel-navy mt-1">
                  Amitel Internet Leased Line
                </h3>
              </div>
            </div>

            <div className="flex flex-col gap-3.5">
              {COMPARISON_DATA.map((row) => (
                <div key={row.feature} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0 text-xs font-black mt-0.5">
                    ✓
                  </div>
                  <div className="flex-1">
                    <span className="text-[11px] font-bold text-amitel-red uppercase tracking-wide block">
                      {row.feature}
                    </span>
                    <span className="text-xs text-slate-900 font-bold leading-relaxed block mt-0.5">
                      {row.amitel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* CTA ACTION BUTTON                                        */}
        {/* ======================================================== */}
        <div className="mt-10 sm:mt-12 text-center">
          <Button variant="primary" href="#feasibility">
            <span>Get a Free Consultation</span>
            <svg
              className="w-4 h-4 ml-0.5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Button>
        </div>
      </Container>
    </section>
  );
}
