"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

interface Step {
  step: string;
  title: string;
  desc: string;
  timeline: string;
  icon: React.ReactNode;
}

const STEPS: Step[] = [
  {
    step: "01",
    title: "Share Your Requirement",
    desc: "Fill out the quick enquiry form or call us directly with your bandwidth and location needs.",
    timeline: "Within 15 minutes",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Free Feasibility Check",
    desc: "Our optical engineering team verifies dark fiber paths and PoP availability at your address.",
    timeline: "Within 2 hours",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Quick Installation",
    desc: "Physical fiber termination, OTDR splice testing, and router provisioning by our engineers.",
    timeline: "Within 24-48 hours",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "Go Live and Stay Supported",
    desc: "Your dedicated 1:1 pipe activates with 24/7 proactive NOC monitoring and direct engineer support.",
    timeline: "Ongoing 24/7 SLA",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80 relative overflow-hidden" id="how-it-works">
      {/* Background Subtle Ambient Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <SectionHeader
          eyebrow="Fast-Track Deployment"
          title={
            <>
              How It <span className="text-amitel-red">Works</span>
            </>
          }
          subtitle="From initial enquiry to active enterprise optical fiber in your premises — simple, transparent, and hassle-free."
          align="center"
        />

        {/* ======================================================== */}
        {/* DESKTOP TIMELINE (Horizontal, lg and up)                 */}
        {/* ======================================================== */}
        <div className="hidden lg:block relative mb-14">
          {/* Continuous Horizontal Connecting Line */}
          <div className="absolute top-[28px] left-[12%] right-[12%] h-[2px] bg-slate-200 z-0">
            <div className="h-full bg-gradient-to-r from-amitel-red via-amitel-red to-red-300 w-full" />
          </div>

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {STEPS.map((s, idx) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Numbered Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-white border-2 border-amitel-red shadow-md shadow-red-500/10 flex items-center justify-center text-amitel-red relative z-10 group-hover:scale-110 group-hover:bg-amitel-red group-hover:text-white transition-all duration-300">
                  <div className="flex flex-col items-center justify-center leading-none">
                    <span className="text-[10px] font-black tracking-wider uppercase mb-0.5">
                      {s.step}
                    </span>
                    <div className="transition-transform group-hover:scale-105">
                      {s.icon}
                    </div>
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-base font-extrabold text-amitel-navy group-hover:text-amitel-red transition-colors mt-5 tracking-tight leading-snug">
                  {s.title}
                </h3>

                {/* 1-Line Description */}
                <p className="text-xs text-slate-500 font-normal leading-relaxed mt-2 max-w-[220px]">
                  {s.desc}
                </p>

                {/* Estimated Timeline Placeholder Label */}
                <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-amitel-red text-[11px] font-bold tracking-wide">
                  <svg className="w-3.5 h-3.5 text-amitel-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" strokeWidth="2" />
                    <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <span>{s.timeline}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ======================================================== */}
        {/* MOBILE TIMELINE (Vertical, below lg)                      */}
        {/* ======================================================== */}
        <div className="lg:hidden relative pl-8 border-l-2 border-red-200 space-y-9 ml-4 mb-12">
          {STEPS.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Numbered Indicator Node on the Vertical Line */}
              <div className="absolute -left-[45px] top-0 w-8 h-8 rounded-xl bg-white border-2 border-amitel-red text-amitel-red font-black text-xs flex items-center justify-center shadow-sm">
                {s.step}
              </div>

              {/* Title & Timeline */}
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="text-base font-extrabold text-amitel-navy">
                  {s.title}
                </h3>
                <span className="text-[10px] font-bold text-amitel-red bg-red-50 px-2 py-0.5 rounded border border-red-100">
                  {s.timeline}
                </span>
              </div>

              {/* 1-Line Description */}
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ======================================================== */}
        {/* ENDING CTA: "Start Your Enquiry"                         */}
        {/* ======================================================== */}
        <div className="text-center pt-4">
          <Button variant="primary" href="#feasibility">
            <span>Start Your Enquiry</span>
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

