"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const FEATURES = [
  {
    title: "Dedicated Internet",
    desc: "1:1 high-performance pipe for uninterrupted business growth.",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12h19" />
        <path d="M12 2.5a15.3 15.3 0 0 1 4 9.5 15.3 15.3 0 0 1-4 9.5 15.3 15.3 0 0 1-4-9.5 15.3 15.3 0 0 1 4-9.5z" />
      </svg>
    ),
  },
  {
    title: "Managed Wi-Fi",
    desc: "Seamless and secure wireless networks across all work zones.",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <circle cx="12" cy="20" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Enterprise Networking",
    desc: "Scalable SD-WAN & routing for multi-location businesses.",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="7" rx="1.5" />
        <rect x="2" y="14" width="20" height="7" rx="1.5" />
        <line x1="6" y1="6.5" x2="6.01" y2="6.5" strokeWidth="2.4" />
        <line x1="9" y1="6.5" x2="9.01" y2="6.5" strokeWidth="2.4" />
        <line x1="6" y1="17.5" x2="6.01" y2="17.5" strokeWidth="2.4" />
        <line x1="9" y1="17.5" x2="9.01" y2="17.5" strokeWidth="2.4" />
        <path d="M17 10v4" />
        <path d="M14 12h6" />
      </svg>
    ),
  },
  {
    title: "Security Solutions",
    desc: "Next-gen DDoS, firewall and data protection systems.",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export default function FeatureStrip() {
  return (
    <section className="bg-white border-b border-slate-200/80 py-7">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {FEATURES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group flex items-start gap-3.5 p-4 rounded-xl bg-slate-50/60 hover:bg-white border border-slate-200/70 hover:border-slate-300 hover:shadow-md hover:shadow-slate-200/50 transition-all duration-200 cursor-pointer"
            >
              {/* Clean Vector Icon Badge */}
              <div className="w-11 h-11 rounded-lg bg-red-50 text-amitel-red flex items-center justify-center flex-shrink-0 group-hover:bg-amitel-red group-hover:text-white transition-colors duration-200">
                {item.icon}
              </div>

              {/* Title & Description */}
              <div className="flex-1 min-w-0">
                <h3 className="text-[14px] font-bold text-slate-900 group-hover:text-amitel-red transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-[12px] text-slate-500 leading-relaxed font-normal mt-1">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
