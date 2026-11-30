"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

interface Plan {
  id: string;
  name: string;
  bandwidth: string;
  badge?: string;
  isPopular?: boolean;
  idealFor: string;
  teamSize: string;
  price: string;
  priceSubtext: string;
  features: string[];
  ctaText: string;
}

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    bandwidth: "20-50 Mbps",
    idealFor: "Small offices, startups & clinics",
    teamSize: "Ideal for 10-25 Users",
    price: "₹4,999",
    priceSubtext: "per month / billed annually",
    features: [
      "1:1 Symmetrical Upload & Download",
      "Free Usable Static IPv4 Pool",
      "99.9% Contractual SLA Uptime",
      "24/7 Priority NOC Support",
      "Free Building Fiber Installation",
    ],
    ctaText: "Get Starter Quote",
  },
  {
    id: "business",
    name: "Business",
    bandwidth: "100 Mbps",
    badge: "MOST POPULAR",
    isPopular: true,
    idealFor: "IT firms, agencies & corporate branches",
    teamSize: "Ideal for 25-100 Users",
    price: "₹8,999",
    priceSubtext: "per month / billed annually",
    features: [
      "1:1 Symmetrical Gigabit Optical Fiber",
      "Multiple Static IPs (/29 Subnet Pool)",
      "99.95% Enterprise SLA Uptime",
      "24/7 Direct NOC & Dedicated Account Mgr",
      "Free Installation & Dual-CPE Setup",
    ],
    ctaText: "Get Business Quote",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    bandwidth: "500 Mbps",
    idealFor: "High-density campuses, hospitals & BPOs",
    teamSize: "Ideal for 100-300 Users",
    price: "₹18,999",
    priceSubtext: "per month / billed annually",
    features: [
      "Ultra-Low Latency (<2.5ms Intra-NCR)",
      "Dedicated /28 Subnet IPv4 Pool",
      "99.95% High-Availability SLA",
      "24/7 L2/L3 Engineering Line & 2-hr MTTR",
      "Free Dark Fiber Dual-Riser Entry",
    ],
    ctaText: "Get Enterprise Quote",
  },
  {
    id: "custom",
    name: "Custom",
    bandwidth: "1 Gbps+",
    idealFor: "Data centers, colleges & multi-branch SD-WAN",
    teamSize: "Ideal for 300+ Users / Multi-Site",
    price: "Custom Quote",
    priceSubtext: "tailored commercial pricing",
    features: [
      "Multi-Gigabit Dark Fiber Ring",
      "Direct BGP Peering & NIXI Interconnect",
      "Bespoke 99.99% Dual-Ring Redundancy SLA",
      "Dedicated Technical Account Director",
      "Turnkey Hardware & SD-WAN Routing",
    ],
    ctaText: "Contact for Custom Plan",
  },
];

export default function BandwidthPlans() {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80 relative overflow-hidden" id="plans">
      {/* Background Subtle Gradient Lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <SectionHeader
          eyebrow="Dedicated Leased Line Tiers"
          title={
            <>
              Choose Your <span className="text-amitel-red">Bandwidth</span>
            </>
          }
          subtitle="Guaranteed 1:1 unconstrained symmetrical leased lines engineered for Delhi-NCR businesses. Scalable bandwidth that grows with your team."
          align="center"
        />

        {/* 4 Plan Cards Grid (1 col on mobile, 2 cols on tablet, 4 cols on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`rounded-2xl flex flex-col justify-between transition-all duration-300 relative ${
                plan.isPopular
                  ? "bg-white border-2 border-amitel-red shadow-xl shadow-red-500/10 lg:-translate-y-2 ring-1 ring-red-500/20"
                  : "bg-white border border-slate-200/90 shadow-sm hover:border-slate-300 hover:shadow-md"
              }`}
            >
              {/* Most Popular Floating Pill Badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-amitel-red text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    <span>{plan.badge}</span>
                  </span>
                </div>
              )}

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                {/* Plan Header */}
                <div className="border-b border-slate-100 pb-5 mb-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      {plan.name}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      1:1 Dedicated
                    </span>
                  </div>

                  {/* Bandwidth Large Display */}
                  <div className="mt-2 text-2xl sm:text-3xl font-black text-amitel-navy tracking-tight">
                    {plan.bandwidth}
                  </div>

                  {/* Team Size & Use Case */}
                  <div className="mt-2 text-xs font-bold text-amitel-red">
                    {plan.teamSize}
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium leading-relaxed mt-0.5">
                    {plan.idealFor}
                  </div>
                </div>

                {/* Price Display - Standardized height across all 4 cards */}
                <div className="mb-6 min-h-[72px] flex flex-col justify-end">
                  {plan.id === "custom" ? (
                    <div>
                      <div className="text-[11px] text-slate-500 font-medium">Enterprise custom</div>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-2xl sm:text-3xl font-black text-amitel-navy tracking-tight">
                          {plan.price}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-normal mt-0.5">
                        {plan.priceSubtext}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="text-[11px] text-slate-500 font-medium">Starting from</div>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-2xl sm:text-3xl font-black text-amitel-navy tracking-tight">
                          {plan.price}
                        </span>
                        <span className="text-xs text-slate-500 font-semibold">/month</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-normal mt-0.5">
                        {plan.priceSubtext}
                      </div>
                    </div>
                  )}
                </div>

                {/* Included Features List */}
                <div className="flex-1">
                  <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 block mb-3">
                    What&apos;s Included:
                  </span>
                  <ul className="space-y-2.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-700 leading-snug">
                        <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer with CTA Button */}
              <div className="p-6 pt-0">
                <Button
                  variant={plan.isPopular ? "primary" : "secondary"}
                  href="#feasibility"
                  fullWidth
                  className="!py-3 !px-4 text-xs"
                >
                  {plan.ctaText}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Small Bottom Guarantee Note */}
        <div className="mt-10 sm:mt-12 flex items-center justify-center gap-2 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-xs text-slate-700 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <svg className="w-4 h-4 text-amitel-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth="2" />
              <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Feasibility check and quote in 15 minutes.</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

