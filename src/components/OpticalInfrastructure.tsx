"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

const POPS = [
  { name: "Noida Sector 62 Data Hub", type: "Core DWDM PoP", status: "Active Ring" },
  { name: "Noida Expressway TechZone", type: "Distribution Ring", status: "Active Ring" },
  { name: "Gurugram DLF Cyber City", type: "Ultra-Low Latency PoP", status: "Active Ring" },
  { name: "Okhla Industrial Phase-III", type: "Enterprise Core Hub", status: "Active Ring" },
  { name: "Greater Noida Knowledge Park", type: "Direct Fiber Hub", status: "Active Ring" },
];

export default function OpticalInfrastructure() {
  const [activePoP, setActivePoP] = useState(0);

  return (
    <section className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80 relative overflow-hidden" id="network">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 right-1/4 w-[450px] h-[300px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Standard Section Header */}
        <SectionHeader
          eyebrow="Carrier-Grade Optical Backbone"
          title={
            <>
              Redundant Ring Topology <span className="text-amitel-red">Across Delhi-NCR</span>
            </>
          }
          subtitle="Direct physical ring presence in Noida Expressway, Sector 62 Data Hubs, Gurugram Cyber City, DLF CyberPark, and Okhla Industrial Area eliminates single points of optical failure with automatic sub-50ms self-healing fiber switching."
          align="center"
        />

        {/* Map & Facility Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative w-full rounded-2xl overflow-hidden bg-slate-950 text-white shadow-2xl border border-slate-800"
        >
          {/* Ambient Top Light Beam */}
          <div className="absolute top-0 right-1/4 w-[450px] h-[250px] bg-amitel-red/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
            {/* Left Column Information */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-rose-400 text-xs uppercase tracking-wider font-semibold shadow-inner">
                  <svg className="w-4 h-4 text-amitel-red" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="3" />
                    <circle cx="19" cy="5" r="2" />
                    <circle cx="5" cy="5" r="2" />
                    <circle cx="19" cy="19" r="2" />
                    <circle cx="5" cy="19" r="2" />
                    <line x1="7" y1="6.5" x2="10" y2="10" />
                    <line x1="17" y1="6.5" x2="14" y2="10" />
                    <line x1="7" y1="17.5" x2="10" y2="14" />
                    <line x1="17" y1="17.5" x2="14" y2="14" />
                  </svg>
                  <span>Carrier-Grade Optical Backbone</span>
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-white leading-snug">
                  High-Availability Metro Optical Ring
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  Redundant dark fiber architecture with direct DWDM cross-connects and automated fast reroute protecting enterprise links against unexpected physical fiber cuts.
                </p>
              </div>

              {/* Interactive NCR PoP Selector */}
              <div className="my-6 space-y-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Direct Pre-Lit Enterprise Nodes:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {POPS.map((pop, idx) => (
                    <button
                      key={pop.name}
                      type="button"
                      onClick={() => setActivePoP(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                        activePoP === idx
                          ? "bg-amitel-red text-white shadow-sm"
                          : "bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${activePoP === idx ? "bg-white" : "bg-emerald-400"}`} />
                      <span>{pop.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stats Metrics */}
              <div className="pt-5 border-t border-slate-800/80 flex items-center gap-6 sm:gap-8">
                <div>
                  <div className="font-mono text-xl sm:text-2xl text-amitel-red font-extrabold tracking-tight">
                    1,400+ KM
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Underground Dark Fiber
                  </div>
                </div>
                <div className="h-8 w-px bg-slate-800" />
                <div>
                  <div className="font-mono text-xl sm:text-2xl text-emerald-400 font-extrabold tracking-tight">
                    28 Nodes
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    DWDM Metro PoPs
                  </div>
                </div>
                <div className="h-8 w-px bg-slate-800 hidden sm:block" />
                <div className="hidden sm:block">
                  <div className="font-mono text-xl sm:text-2xl text-white font-extrabold tracking-tight">
                    100G
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Core Backbone Mesh
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Telecommunications Facility */}
            <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-full overflow-hidden group">
              <img
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90"
                alt="Amitel Central NOC and Optical Core Routing Infrastructure"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3vSX5h7MG_7hJ4re0tCqqEDXZzU6Ma2eAgPwBwfiGWvWxFhj7VTCRoB0fGMHHy8iTt8FDF25YHMzHXUPba3QjlGcRnjX4KVVFKdVxxjJi7ufanfNV1PxlTyg6Z95U98Q6n_yAPyRJ2WZ9eIeWojNtOsXZ8B6fKIKiYfvbxG1yoEsc57IAWkYAL6Xf9GpcOCDrUEvOV6t7J0xkYyIS4welSo-8AvkHqX6FTv3YFVaQ"
                loading="lazy"
              />
              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent lg:bg-gradient-to-r lg:from-slate-950 lg:via-slate-950/30 lg:to-transparent" />

              {/* Floating Live Telemetry Overlay Card */}
              <div className="absolute bottom-6 right-6 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 p-4 rounded-xl shadow-2xl max-w-xs text-xs space-y-1.5">
                <div className="flex items-center justify-between text-slate-400 font-semibold">
                  <span>Selected Metro PoP:</span>
                  <span className="text-emerald-400 font-mono font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Active
                  </span>
                </div>
                <div className="text-white font-bold text-sm">
                  {POPS[activePoP].name}
                </div>
                <div className="text-slate-400 text-[11px] leading-snug">
                  {POPS[activePoP].type} • Ring Redundancy Confirmed
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mini Widget: Check availability at your address */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-amitel-red border border-red-100 flex items-center justify-center shrink-0 shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 leading-tight">
                Check availability at your address
              </h4>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Enter your office location or sector to verify instant dark fiber reach.
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const el = document.getElementById("feasibility");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2 w-full md:w-auto"
          >
            <input
              type="text"
              placeholder="Enter office sector or pincode..."
              className="w-full md:w-72 px-4 py-3 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-amitel-red focus:ring-2 focus:ring-red-500/10 bg-slate-50/50"
            />
            <Button variant="primary" type="submit" className="!py-3 !px-5 text-xs whitespace-nowrap">
              Check Now
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
