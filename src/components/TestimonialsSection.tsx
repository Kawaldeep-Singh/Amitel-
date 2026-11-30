"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  designation: string;
  company: string;
  logoPlaceholder: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      '"Switching to Amitel\'s 1:1 dedicated leased line resolved our recurring video call drops and AWS latency spikes. The symmetrical gigabit connection has delivered 99.98% real-world uptime across our 180+ developers in Noida."',
    name: "Rajiv Malhotra",
    designation: "Chief Technology Officer",
    company: "NexGen Cloud Labs, Noida Sector 62",
    logoPlaceholder: "NEXGEN LABS",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      '"In high-density corporate healthcare, cloud PACS imaging and telemedicine sessions cannot tolerate even 2 seconds of packet drop. Amitel\'s dual-ring fiber redundancy and 15-minute NOC response provide unmatched reliability."',
    name: "Dr. Sunita Deshmukh",
    designation: "Head of Digital Systems",
    company: "Apex Healthcare Network, Gurugram",
    logoPlaceholder: "APEX HEALTH",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      '"Amitel engineered a turnkey fiber ring with high-density campus Wi-Fi 6 across our 4-floor manufacturing facility in Okhla. Their engineers had us operational 3 days ahead of schedule with zero transition downtime."',
    name: "Alok Verma",
    designation: "VP of Operations & Infrastructure",
    company: "Precision Dynamics India, Okhla Phase III",
    logoPlaceholder: "PRECISION",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [mobileIdx, setMobileIdx] = useState(0);

  const nextMobile = () => {
    setMobileIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevMobile = () => {
    setMobileIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80 relative overflow-hidden" id="testimonials">
      {/* Background Subtle Ambient Lighting */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[350px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[350px] bg-blue-500/5 rounded-full blur-[130px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <SectionHeader
          eyebrow="Customer Testimonials"
          title={
            <>
              What Our <span className="text-amitel-red">Customers Say</span>
            </>
          }
          subtitle="Trusted by business owners, IT directors, and operations leaders across Delhi-NCR. Real feedback from mission-critical deployments."
          align="center"
        />

        {/* ======================================================== */}
        {/* DESKTOP VIEW: 3 TESTIMONIAL CARDS (lg screens)           */}
        {/* ======================================================== */}
        <div className="hidden lg:grid grid-cols-3 gap-6 items-stretch mb-12">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Rating Row & Header Quote Symbol */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded">
                    5.0 RATING
                  </span>
                </div>

                {/* Customer Quote (2-3 lines) */}
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal italic mb-6">
                  {t.quote}
                </p>
              </div>

              {/* Author & Company Block */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-red-50 text-amitel-red border border-red-200/80 font-black text-xs flex items-center justify-center shrink-0">
                    CN
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 leading-tight">
                      {t.name}
                    </h4>
                    <p className="text-[10.5px] text-slate-500 font-medium leading-tight mt-0.5 truncate max-w-[150px]">
                      {t.designation}
                    </p>
                    <p className="text-[10px] text-amitel-red font-semibold mt-0.5 truncate max-w-[150px]">
                      {t.company}
                    </p>
                  </div>
                </div>

                {/* Logo Placeholder Badge */}
                <div className="px-2 py-1 rounded bg-slate-50 border border-slate-200/80 text-[9px] font-bold text-slate-500 uppercase tracking-tight shrink-0">
                  {t.logoPlaceholder}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ======================================================== */}
        {/* MOBILE VIEW: 1 CARD PER VIEW SLIDER (< lg screens)       */}
        {/* ======================================================== */}
        <div className="lg:hidden mb-12">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={TESTIMONIALS[mobileIdx].id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28 }}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between min-h-[260px]"
              >
                <div>
                  {/* Rating & Header */}
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      5.0 VERIFIED
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-xs text-slate-700 leading-relaxed italic mb-5">
                    {TESTIMONIALS[mobileIdx].quote}
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      {TESTIMONIALS[mobileIdx].name}
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {TESTIMONIALS[mobileIdx].designation}
                    </p>
                    <p className="text-[10px] text-amitel-red font-semibold">
                      {TESTIMONIALS[mobileIdx].company}
                    </p>
                  </div>
                  <span className="px-2 py-1 rounded bg-slate-50 border border-slate-200 text-[8.5px] font-bold text-slate-500 uppercase shrink-0">
                    {TESTIMONIALS[mobileIdx].logoPlaceholder}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Controls */}
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={prevMobile}
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-amitel-red transition-colors shadow-sm"
                aria-label="Previous testimonial"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Dots */}
              <div className="flex items-center gap-1.5">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setMobileIdx(i)}
                    className={`h-2 rounded-full transition-all ${
                      mobileIdx === i ? "w-6 bg-amitel-red" : "w-2 bg-slate-300"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextMobile}
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-amitel-red transition-colors shadow-sm"
                aria-label="Next testimonial"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* FEATURED CASE STUDY CARD                                 */}
        {/* ======================================================== */}
        <div className="mt-12 rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: Industry Tag, Title, Summary, Link */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-amitel-red text-[11px] font-bold uppercase tracking-wider mb-3">
                  <span>Featured Case Study</span>
                  <span>•</span>
                  <span>FinTech & Quantitative Trading</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-amitel-navy tracking-tight leading-snug mb-2">
                  How a Sector 62 FinTech Firm Eliminated Latency Spikes and Achieved 99.99% Uptime
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                  How Amitel deployed dedicated 1:1 symmetrical optical leased lines and campus-wide high-density Wi-Fi 6 to eliminate peak-hour latency and secure uninterrupted business growth.
                </p>
              </div>

              <div>
                <a
                  href="#feasibility"
                  className="inline-flex items-center text-amitel-red hover:text-amitel-red-dark font-bold text-xs group transition-colors"
                >
                  <span>Read Full Case Study</span>
                  <svg className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Column: 3 small blocks (Problem, Solution, Result) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Problem */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
                  Problem
                </span>
                <p className="text-xs text-slate-700 leading-snug">
                  Severe peak-hour packet drops and jitter on shared broadband disrupted live stock market API streaming and terminal executions.
                </p>
              </div>

              {/* Solution */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
                  Solution
                </span>
                <p className="text-xs text-slate-700 leading-snug">
                  Dedicated 1 Gbps 1:1 symmetrical optical leased line with dark fiber dual-riser entry, sub-3ms latency, and 24/7 proactive NOC monitoring.
                </p>
              </div>

              {/* Result */}
              <div className="p-4 rounded-xl bg-red-50/60 border border-red-200/70 flex flex-col justify-center">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amitel-red block mb-1">
                  Result
                </span>
                <div className="text-3xl font-black text-amitel-navy tracking-tight leading-none">
                  99.8%
                </div>
                <span className="text-[11px] text-slate-600 font-bold mt-1 leading-tight">
                  downtime reduced & &lt;3ms latency
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

