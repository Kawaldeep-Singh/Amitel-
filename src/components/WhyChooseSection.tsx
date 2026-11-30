"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

const PILLARS = [
  {
    title: "Reliable Performance",
    stat: "99.95% Contractual SLA",
    desc: "Consistent 1:1 symmetrical throughput with sub-5ms intra-NCR latency. Zero dynamic throttling, zero contention, and zero peak-hour congestion.",
    badge: "Active Redundancy",
    bullet: "Dual-ring automated failover",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Custom Solutions",
    stat: "Tailored Topologies",
    desc: "Bespoke dark fiber routing, static /29 IPv4 pools, and direct BGP multi-homing peering with NIXI and major cloud providers (AWS, Azure, GCP).",
    badge: "Direct Peering",
    bullet: "Multi-cloud virtual interconnects",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: "Expert Team",
    stat: "15+ Years Track Record",
    desc: "Cisco & Juniper certified optical network architects managing physical fiber entry, OTDR testing, building risers, and hardware routing.",
    badge: "CCIE Certified",
    bullet: "Dedicated technical account manager",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "24/7 NOC Support",
    stat: "<15 Min Response SLA",
    desc: "Direct zero-IVR access to L2/L3 network engineers at our Noida Sector 8 HQ (+91 7678209090) backed by on-ground optical fiber restoration teams.",
    badge: "Direct NOC Line",
    bullet: "Mobile OTDR fiber splicing vans",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
];

export default function WhyChooseSection() {
  return (
    <section className="bg-white border-b border-slate-200/80 py-16 sm:py-24 relative overflow-hidden" id="why-us">
      {/* Background Decorative Gradient Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-slate-100/60 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Centered Section Header */}
        <SectionHeader
          eyebrow="WHY CHOOSE AMITEL"
          title={
            <>
              More Than Just Connectivity. <br className="hidden sm:inline" />
              <span className="text-amitel-red">Engineered for Enterprise Continuity.</span>
            </>
          }
          subtitle="We eliminate the compromises of consumer broadband sharing ratios. Amitel provides contractually backed optical links, zero throttling, and proactive monitoring directly connecting high-density Delhi-NCR hubs."
          align="center"
        />

        {/* 4 Pillars Grid with Generous Breathing Room */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.09 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-[0_4px_25px_-4px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:border-red-200 relative overflow-hidden"
            >
              {/* Top Accent Line on Hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-amitel-red opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Header Row: Icon + Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-amitel-red shadow-sm transition-all duration-300 group-hover:bg-amitel-red group-hover:text-white group-hover:scale-110">
                    {pillar.icon}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 bg-slate-100/80 px-2.5 py-1 rounded-full group-hover:bg-red-50 group-hover:text-amitel-red transition-colors">
                    {pillar.badge}
                  </span>
                </div>

                {/* Highlight Metric / Stat */}
                <div className="text-xs font-extrabold uppercase tracking-wider text-amitel-red mb-1 font-mono">
                  {pillar.stat}
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-amitel-navy mb-3 group-hover:text-amitel-red transition-colors">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed font-normal mb-6">
                  {pillar.desc}
                </p>
              </div>

              {/* Bullet Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-700">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span className="text-slate-600 group-hover:text-slate-900 transition-colors">
                  {pillar.bullet}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Centered Action Button below the 4 pillar cards */}
        <div className="mt-10 text-center">
          <Button variant="dark" href="#feasibility">
            <span>Check Feasibility at Your Site</span>
            <svg
              className="w-4 h-4 text-red-400 ml-1"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.4"
              viewBox="0 0 24 24"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Button>
        </div>

        {/* Carrier Trust / Assurance Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 sm:mt-16 rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h4 className="text-base font-bold text-white">DoT Category-A ISP Licensed Carrier</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Contractually backed financial credits for SLA downtime. Enterprise connectivity deployed in 72 hours.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
            <a
              href="tel:+917678209090"
              className="text-xs font-semibold text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>NOC: +91 7678209090</span>
            </a>
            <Button
              variant="primary"
              href="#feasibility"
              className="!px-5 !py-2.5 text-xs"
            >
              Get Custom SLA
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
