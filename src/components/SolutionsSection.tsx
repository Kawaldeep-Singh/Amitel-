"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const SOLUTIONS_DATA = [
  {
    id: "leased-line",
    title: "Internet Leased Line",
    tag: "1:1 Symmetrical",
    desc: "Unconstrained dedicated optical fiber with sub-5ms intra-NCR latency, redundant DWDM core routing, and contractual 99.95% uptime SLAs.",
    specs: ["Speeds up to 10 Gbps", "Sub-5ms Intra-NCR Latency", "99.95% Contractual SLA"],
    image: "/images/ill-fiber.jpg",
    alt: "High-speed optical fiber cables with carrier termination",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" x2="22" y1="12" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: "wifi-solutions",
    title: "Managed Office Wi-Fi",
    tag: "Wi-Fi 6 Enterprise",
    desc: "High-density multi-AP wireless mesh with zero-handoff roaming, automated RF channel steering, and isolated guest VLAN networks.",
    specs: ["Multi-SSID Isolation", "500+ Concurrent Devices", "Cloud RF Management"],
    image: "/images/office-wifi.jpg",
    alt: "Commercial ceiling access point unit installed in modern office",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" strokeLinecap="round" strokeLinejoin="round" />
        <line strokeLinecap="round" strokeWidth="2.5" x1="12" x2="12.01" y1="20" y2="20" />
      </svg>
    ),
  },
  {
    id: "network-infra",
    title: "Network Infrastructure",
    tag: "SD-WAN & Routing",
    desc: "Enterprise structured cabling, server rack integration, managed Layer-3 core switches, and multi-location SD-WAN interconnects.",
    specs: ["Dual-WAN Auto Failover", "Cat6A & 10G Fiber Patch", "Live NOC Telemetry"],
    image: "/images/network-infra.jpg",
    alt: "Server room rack with structured network patch cables",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        <line x1="12" x2="6" y1="7.5" y2="15.5" />
        <line x1="12" x2="18" y1="7.5" y2="15.5" />
      </svg>
    ),
  },
  {
    id: "security",
    title: "Security & Edge Firewall",
    tag: "Next-Gen Firewall",
    desc: "Unified perimeter threat management with deep packet inspection, real-time intrusion prevention, secure IPsec VPN tunnels, and IP CCTV.",
    specs: ["IPS / IDS Protection", "IPsec & SSL VPN Tunnels", "Enterprise IP CCTV"],
    image: "/images/security-cctv.jpg",
    alt: "Commercial security surveillance camera with edge connectivity",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function SolutionsSection() {
  return (
    <section className="py-14 sm:py-20 bg-amitel-bg border-b border-slate-200/80" data-purpose="solutions-catalog" id="solutions">
      <Container>
        <SectionHeader
          eyebrow="Enterprise Solutions"
          title="Engineered network infrastructure for modern enterprises"
          subtitle="From 1:1 dedicated optical leased lines to campus-wide Wi-Fi 6 mesh and perimeter edge security, Amitel delivers carrier-grade connectivity backed by contractual SLAs."
          align="center"
        />

        {/* 4 Cards Clean Enterprise Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SOLUTIONS_DATA.map((card) => (
            <article
              key={card.id}
              className="bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group overflow-hidden"
            >
              <div>
                {/* Media Container with integrated technical badge */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  <Image
                    alt={card.alt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90"
                    src={card.image}
                    width={400}
                    height={176}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Clean Technical Tag in Image Header */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="font-mono text-[10.5px] font-semibold text-white bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 uppercase tracking-wider">
                      {card.tag}
                    </span>
                  </div>

                  {/* Icon Indicator In Image Corner */}
                  <div className="absolute bottom-3.5 right-3.5 w-7 h-7 rounded-lg bg-slate-900/90 text-white flex items-center justify-center border border-white/10 group-hover:bg-amitel-red transition-colors duration-200">
                    {card.icon}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-5 sm:p-6">
                  <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-amitel-red transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal mb-4">
                    {card.desc}
                  </p>

                  {/* Technical Specs List */}
                  <div className="pt-3 border-t border-slate-100 space-y-1.5">
                    {card.specs.map((spec) => (
                      <div key={spec} className="flex items-center gap-2 text-[11px] font-mono text-slate-600">
                        <span className="w-1 h-1 rounded-full bg-amitel-red flex-shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
                <a
                  className="inline-flex items-center text-xs font-bold text-slate-700 hover:text-amitel-red transition-colors group/btn"
                  href="#feasibility"
                >
                  <span>Explore specifications</span>
                  <svg
                    className="w-3.5 h-3.5 ml-1 transition-transform duration-150 group-hover/btn:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet Direct Action Centered Below Grid */}
        <div className="mt-10 sm:mt-12 text-center">
          <a
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-amitel-red transition-colors"
            href="#feasibility"
          >
            <span>Need a custom multi-gigabit enterprise network architecture?</span>
            <span className="text-amitel-red underline underline-offset-2">Consult with a Network Engineer →</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
