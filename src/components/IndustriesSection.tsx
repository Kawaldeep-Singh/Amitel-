"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

const INDUSTRIES = [
  {
    name: "Corporate Offices",
    tag: "1:1 Dedicated Fiber",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Manufacturing",
    tag: "IoT & SCADA Telemetry",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path d="M19 21V9.5l-4 2.5V9.5L11 12V3H5v18h14z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="8" cy="7" r="1" />
        <circle cx="8" cy="11" r="1" />
      </svg>
    ),
  },
  {
    name: "Retail & Showrooms",
    tag: "POS Cloud Redundancy",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Education & Campus",
    tag: "High-Density Wi-Fi",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path d="M12 14l9-5-9-5-9 5 9 5z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 10v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Healthcare",
    tag: "HIPAA & Zero Downtime",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Hospitality",
    tag: "Guest Captive Mesh",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path d="M3 7v11m0-4h18m0-7v11M7 10h10M7 7a2 2 0 012-2h6a2 2 0 012 2v3H7V7z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Real Estate & IT Parks",
    tag: "Dual-Riser Fiber Entry",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path d="M8 21h8m-8 0v-4m8 4v-4m-8 0h8M3 21h5V8a1 1 0 011-1h6a1 1 0 011 1v13h5m-5-9h2m-2-4h2M6 12h2m-2 4h2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Government & PSU",
    tag: "Secure MPLS & Leased Line",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path d="M3 21h18M4 18h16M6 18v-7m4 7v-7m4 7v-7m4 7v-7M2 11l10-7 10 7H2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function IndustriesSection() {
  return (
    <section
      className="bg-amitel-dark text-white py-16 sm:py-24 border-y border-slate-800/90 relative overflow-hidden"
      data-purpose="industries-ribbon"
      id="industries"
    >
      {/* High-Tech Network Constellation Dots Background */}
      <div className="absolute inset-0 network-dots-bg opacity-70 pointer-events-none" />

      {/* Ambient Red Aura Glow in Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[320px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Centered Dark Section Header */}
        <SectionHeader
          dark
          eyebrow="INDUSTRIES WE SERVE"
          title={
            <>
              Dedicated Connectivity for <span className="text-red-500">Every Business</span>
            </>
          }
          subtitle="Every vertical requires customized throughput SLAs, contention ratios, and latency guarantees. Here is how Amitel powers major industry workloads across Delhi-NCR."
          align="center"
        />

        {/* 8 Dark Glass Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {INDUSTRIES.map((ind, idx) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className="bg-slate-900/75 border border-slate-800/90 hover:border-red-500/50 rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md transition-all duration-300 group hover:bg-slate-900 hover:shadow-[0_10px_30px_-5px_rgba(229,25,36,0.18)]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/70 flex items-center justify-center text-slate-300 group-hover:text-red-400 group-hover:bg-red-950/40 group-hover:border-red-500/40 transition-all duration-300 group-hover:scale-105 shadow-sm">
                  {ind.icon}
                </div>
                <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded-md border border-slate-700/40">
                  Sector {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </span>
              </div>

              <div>
                <h4 className="text-base font-bold text-white group-hover:text-red-400 transition-colors mb-1">
                  {ind.name}
                </h4>
                <p className="text-xs text-slate-400 font-medium">
                  {ind.tag}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 group-hover:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>99.95% SLA</span>
                </span>
                <span className="text-red-400 font-semibold group-hover:translate-x-0.5 transition-transform">
                  Configure →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Centered Request Custom SLA Button */}
        <div className="mt-10 sm:mt-12 text-center">
          <Button
            variant="secondary"
            href="#feasibility"
            className="bg-slate-900 border-slate-700 text-slate-200 hover:text-white hover:border-red-500/50"
          >
            <span>Request Custom SLA</span>
            <svg
              className="w-3.5 h-3.5 text-red-400 ml-1 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
            </svg>
          </Button>
        </div>
      </Container>
    </section>
  );
}
