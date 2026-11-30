"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const STEPS = [
  {
    step: "01",
    title: "Site & Latency Audit",
    desc: "Physical fiber entry survey, building riser inspection, assessment of cloud upstream dependencies, and route simulation.",
    timeline: "24 Hours Turnaround",
    icon: "radar"
  },
  {
    step: "02",
    title: "Optical Architecture",
    desc: "Dual-ring dark fiber termination, redundant BGP routing setup, on-site optical testing (OTDR), and CPE provisioning.",
    timeline: "48-72 Hours Delivery",
    icon: "account_tree"
  },
  {
    step: "03",
    title: "24/7/365 NOC Watch",
    desc: "Continuous SNMP polling and ping telemetry monitored by L2/L3 engineers at the central Noida Sector 8 NOC.",
    timeline: "Continuous 60s Polling",
    icon: "monitoring"
  },
  {
    step: "04",
    title: "Verifiable SLA Delivery",
    desc: "Automated monthly packet loss, latency, and uptime reports with transparent financial penalty credits.",
    timeline: "99.95% Contractual SLA",
    icon: "verified"
  }
];

export default function PipelineSection() {
  return (
    <section className="w-full py-16" id="pipeline">
      <Container>
      <div className="text-center max-w-xl mx-auto mb-space-xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-primary-container font-label-sm text-label-sm uppercase tracking-wider font-bold mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
          Deployment Execution
        </div>
        <h2 className="font-headline-xl text-headline-xl text-on-surface font-extrabold tracking-tight">
          How Amitel Delivers Guaranteed Uptime
        </h2>
        <p className="mt-space-sm font-body-md text-body-md text-secondary">
          From initial optical survey to round-the-clock telemetry in 4 rigorous steps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md relative">
        {STEPS.map((s, idx) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.12 }}
            className="p-space-lg bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-xl border border-surface-container-high/80 hover:border-primary-container/30 glow-card transition-all relative flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-space-sm">
                <div className="font-code text-2xl text-primary-container font-black group-hover:scale-110 transition-transform">
                  {s.step}
                </div>
                <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-slate-500 group-hover:text-primary-container group-hover:bg-rose-50 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    {s.icon}
                  </span>
                </div>
              </div>

              <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary-container transition-colors">
                {s.title}
              </h4>

              <p className="mt-space-xs font-body-sm text-body-sm text-secondary leading-relaxed">
                {s.desc}
              </p>
            </div>

            <div className="mt-space-lg pt-space-sm border-t border-surface-container-low font-label-sm text-label-sm text-primary-container font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
              <span>{s.timeline}</span>
            </div>
          </motion.div>
        ))}
      </div>
      </Container>
    </section>
  );
}
