"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, Briefcase, MapPin, Shield } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const MILESTONES = [
  {
    step: "01",
    year: "[YEAR]",
    title: "Company founded in Noida",
    desc: "Started operations in Noida to provide reliable business internet connectivity.",
    icon: Building2,
  },
  {
    step: "02",
    year: "[YEAR]",
    title: "First enterprise client onboarded",
    desc: "Commissioned our first dedicated 1:1 SLA-backed optical leased line.",
    icon: Briefcase,
  },
  {
    step: "03",
    year: "[YEAR]",
    title: "Expanded to Delhi NCR",
    desc: "Scaled our fiber footprint across Delhi, Noida, Greater Noida, and Gurugram.",
    icon: MapPin,
  },
  {
    step: "04",
    year: "[YEAR]",
    title: "Launched managed Wi-Fi and security",
    desc: "Introduced enterprise wireless networking, SD-WAN, and edge security solutions.",
    icon: Shield,
  },
];

export default function Journey() {
  return (
    <section
      id="journey"
      className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80 relative overflow-hidden"
    >
      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Our Journey"
          title="How We Grew"
          align="center"
        />

        {/* Desktop Timeline (Horizontal, lg and up) */}
        <div className="hidden lg:block relative">
          {/* Continuous Horizontal Connecting Line */}
          <div className="absolute top-[28px] left-[12%] right-[12%] h-[2px] bg-slate-200 z-0">
            <div className="h-full bg-gradient-to-r from-amitel-red via-amitel-red to-red-300 w-full" />
          </div>

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {MILESTONES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Numbered Icon Node */}
                  <div className="w-14 h-14 rounded-2xl bg-white border-2 border-amitel-red shadow-md shadow-red-500/10 flex items-center justify-center text-amitel-red relative z-10 group-hover:bg-amitel-red group-hover:text-white transition-colors duration-300">
                    <div className="flex flex-col items-center justify-center leading-none">
                      <span className="text-[10px] font-black tracking-wider uppercase mb-0.5">
                        {item.step}
                      </span>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Year Pill */}
                  <div className="mt-5 inline-flex items-center px-3 py-1 rounded-full bg-red-50 border border-red-100 text-amitel-red text-xs font-bold">
                    {item.year}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-extrabold text-amitel-navy mt-3 tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  {/* 1-line Description */}
                  <p className="text-xs text-slate-600 font-normal leading-relaxed mt-2 max-w-[230px]">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Timeline (Vertical, below lg) */}
        <div className="lg:hidden relative pl-8 border-l-2 border-red-200 space-y-9 ml-5">
          {MILESTONES.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Numbered Indicator Node on Vertical Line */}
              <div className="absolute -left-[49px] top-0 w-8 h-8 rounded-xl bg-white border-2 border-amitel-red text-amitel-red font-black text-xs flex items-center justify-center shadow-sm">
                {item.step}
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-[11px] font-bold text-amitel-red bg-red-50 px-2.5 py-0.5 rounded-xl border border-red-100">
                  {item.year}
                </span>
                <h3 className="text-base font-extrabold text-amitel-navy">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
