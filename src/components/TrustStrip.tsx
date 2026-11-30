"use client";

import React from "react";
import Container from "@/components/ui/Container";

const STATS = [
  {
    value: "1,250+",
    label: "Enterprise Clients",
    subtext: "Across Delhi, Noida & Gurugram",
    metric: "Dedicated 1:1 Links",
  },
  {
    value: "99.99%",
    label: "Core Ring SLA",
    subtext: "Contractually backed guarantee",
    metric: "Sub-4hr MTTR",
  },
  {
    value: "24/7/365",
    label: "Direct NOC Support",
    subtext: "L2/L3 engineers on-duty",
    metric: "< 15min Response",
  },
  {
    value: "18+",
    label: "Years of Engineering",
    subtext: "DoT Category-A licensed carrier",
    metric: "Est. 2008",
  },
];

const CLIENTS = [
  {
    name: "Tech Mahindra",
    category: "IT & Software Parks",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 140 28" fill="currentColor">
        <text x="0" y="20" fontFamily="sans-serif" fontSize="16" fontWeight="800" letterSpacing="-0.5">
          Tech Mahindra
        </text>
      </svg>
    ),
  },
  {
    name: "Max Healthcare",
    category: "Hospitals & Diagnostics",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 140 28" fill="currentColor">
        <path d="M4 14h6m-3-3v6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <text x="16" y="20" fontFamily="sans-serif" fontSize="16" fontWeight="800" letterSpacing="-0.5">
          MAX Healthcare
        </text>
      </svg>
    ),
  },
  {
    name: "Havells India",
    category: "Industrial Manufacturing",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 110 28" fill="currentColor">
        <text x="0" y="20" fontFamily="sans-serif" fontSize="17" fontWeight="900" letterSpacing="0.5">
          HAVELLS
        </text>
      </svg>
    ),
  },
  {
    name: "Amity University",
    category: "Educational Campuses",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 130 28" fill="currentColor">
        <text x="0" y="20" fontFamily="sans-serif" fontSize="16" fontWeight="800" letterSpacing="-0.5">
          AMITY University
        </text>
      </svg>
    ),
  },
  {
    name: "DLF CyberCity",
    category: "Commercial Real Estate",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 120 28" fill="currentColor">
        <text x="0" y="20" fontFamily="sans-serif" fontSize="17" fontWeight="800" letterSpacing="-0.5">
          DLF CyberCity
        </text>
      </svg>
    ),
  },
  {
    name: "Delhivery",
    category: "Logistics & Supply Chain",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 110 28" fill="currentColor">
        <text x="0" y="20" fontFamily="sans-serif" fontSize="17" fontWeight="800" letterSpacing="-0.5">
          DELHIVERY
        </text>
      </svg>
    ),
  },
];

export default function TrustStrip() {
  return (
    <section className="bg-white border-b border-slate-200/80 py-10 sm:py-14" id="trust-strip">
      <Container>
        
        {/* UNIFIED ARCHITECTURAL STATS PANEL */}
        <div className="bg-slate-50/70 rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="p-6 sm:p-7 flex flex-col justify-between group hover:bg-white transition-colors duration-150"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[11px] text-slate-500 font-medium">
                      {stat.metric}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        idx === 3 ? "bg-amitel-red" : "bg-emerald-500"
                      }`}
                    />
                  </div>

                  {/* High-Precision Monospace Figure */}
                  <div className="font-mono text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight leading-none tabular-nums group-hover:text-amitel-red transition-colors">
                    {stat.value}
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-sm font-semibold text-slate-900 leading-snug">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-500 font-normal mt-0.5 leading-relaxed">
                    {stat.subtext}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CLIENT CORPORATE BRAND MARKS */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-slate-100">
          <div className="text-center mb-6">
            <p className="text-xs font-medium text-slate-500">
              Trusted carrier infrastructure powering enterprise networks across Delhi-NCR
            </p>
          </div>

          {/* Clean Monochrome Corporate Marks (Hover reveals authentic tone) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-items-center">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="text-slate-400 hover:text-slate-800 transition-colors duration-200 flex flex-col items-center justify-center opacity-75 hover:opacity-100 cursor-pointer text-center select-none"
                title={`${client.name} • ${client.category}`}
              >
                <div className="flex items-center justify-center">
                  {client.svg}
                </div>
                <span className="text-[10px] font-mono text-slate-400 mt-1.5">
                  {client.category}
                </span>
              </div>
            ))}
          </div>
        </div>

      </Container>
    </section>
  );
}
