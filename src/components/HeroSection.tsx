"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const METRO_NODES = [
  { name: "Noida Sector 62", ping: "1.7ms" },
  { name: "Gurugram Cyber City", ping: "2.1ms" },
  { name: "Okhla Industrial Phase-III", ping: "1.5ms" },
  { name: "NIXI Core Peering", ping: "1.1ms" },
];

export default function HeroSection() {
  const [nodeIdx, setNodeIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setNodeIdx((prev) => (prev + 1) % METRO_NODES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const activeNode = METRO_NODES[nodeIdx];

  // Fiber path coordinate string reused for path and animateMotion
  const fiberPath = "M 40,535 C 240,545 440,490 625,490 S 730,490 805,490";

  return (
    <section className="relative bg-gradient-to-b from-[#fdf7f7] via-[#fbf1f1] to-[#f6e4e5] overflow-hidden min-h-[660px] lg:min-h-[730px] flex items-center border-b border-red-100/70 pt-20 sm:pt-24 lg:pt-28">
      {/* Subtle Optical Fiber Grid Background Pattern */}
      <div className="absolute inset-0 bg-fiber-grid opacity-35 pointer-events-none" />

      {/* Soft Ambient Warm Glow */}
      <div className="absolute top-1/4 right-1/4 w-[480px] h-[360px] bg-red-500/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[520px] h-[400px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Hero Container - Exactly Aligned with Navbar (90% Width) */}
      <Container className="relative z-10 min-h-[580px] sm:min-h-[620px] lg:min-h-[660px] flex items-center">
        {/* Right Side: Dual Telecom Towers, Wi-Fi Router Hub & Animated Optical Fiber */}
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[48%] xl:w-[52%] 2xl:w-[55%] h-full pointer-events-none overflow-hidden select-none pr-3 sm:pr-6 lg:pr-8">
          <svg
            className="w-full h-full object-cover overflow-visible"
            fill="none"
            viewBox="0 0 900 600"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="heroFiberGrad" x1="0%" y1="90%" x2="100%" y2="30%">
                <stop offset="0%" stopColor="#fca5a5" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#ee1c25" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#dc2626" stopOpacity="0.95" />
              </linearGradient>

              <linearGradient id="fiberLaserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#ff6b72" stopOpacity="1" />
                <stop offset="100%" stopColor="#ee1c25" stopOpacity="0.95" />
              </linearGradient>

              <filter id="laserGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* ======================================================== */}
            {/* ANIMATED OPTICAL FIBER CONDUITS (Wire Animation)         */}
            {/* ======================================================== */}

            {/* Base Fiber Conduits */}
            <path
              d={fiberPath}
              fill="none"
              stroke="#fca5a5"
              strokeWidth="4.5"
              opacity="0.45"
            />
            <path
              d="M 90,560 C 290,570 480,510 625,490 S 730,490 805,490"
              fill="none"
              stroke="url(#heroFiberGrad)"
              strokeWidth="3"
              opacity="0.75"
            />

            {/* Active Pulsing Laser Stream flowing along Fiber Wire */}
            <path
              d={fiberPath}
              fill="none"
              stroke="url(#fiberLaserGrad)"
              strokeWidth="4"
              strokeDasharray="24 36"
              strokeLinecap="round"
              filter="url(#laserGlow)"
            >
              <animate attributeName="stroke-dashoffset" from="180" to="0" dur="2.4s" repeatCount="indefinite" />
            </path>

            {/* High-Speed Data Photon Light Bullets gliding into Router & Tower */}
            <circle r="4.5" fill="#ffffff" filter="url(#laserGlow)">
              <animateMotion
                path={fiberPath}
                dur="3s"
                repeatCount="indefinite"
                begin="0s"
              />
            </circle>
            <circle r="3.8" fill="#fecaca" filter="url(#laserGlow)">
              <animateMotion
                path={fiberPath}
                dur="3s"
                repeatCount="indefinite"
                begin="1s"
              />
            </circle>
            <circle r="4.2" fill="#ffffff" filter="url(#laserGlow)">
              <animateMotion
                path={fiberPath}
                dur="3s"
                repeatCount="indefinite"
                begin="2s"
              />
            </circle>

            {/* ======================================================== */}
            {/* INTER-TOWER WIRELESS MICROWAVE BACKHAUL LINK             */}
            {/* High-frequency beam between Router Hub & Main Tower      */}
            {/* ======================================================== */}
            <line
              x1="635"
              y1="395"
              x2="795"
              y2="395"
              stroke="#ee1c25"
              strokeWidth="2.2"
              strokeDasharray="6 5"
              opacity="0.85"
            >
              <animate attributeName="stroke-dashoffset" from="44" to="0" dur="1.2s" repeatCount="indefinite" />
            </line>

            {/* ======================================================== */}
            {/* NODE 2: ENTERPRISE WI-FI ROUTER HUB & RELAY TOWER (X=625)*/}
            {/* ======================================================== */}
            <g id="routerRelayTower">
              {/* Enterprise Edge Router Chassis Base */}
              <rect x="605" y="474" width="40" height="16" rx="3" fill="#0f172a" stroke="#ee1c25" strokeWidth="1.2" />
              {/* Router Optical Ports & Activity LEDs */}
              <rect x="609" y="478" width="3.5" height="4" rx="0.8" fill="#ee1c25" />
              <rect x="614" y="478" width="3.5" height="4" rx="0.8" fill="#ee1c25" />
              <rect x="619" y="478" width="3.5" height="4" rx="0.8" fill="#ee1c25" />
              <circle cx="628" cy="480" r="1.2" fill="#22c55e">
                <animate attributeName="opacity" values="1;0.2;1" dur="0.6s" repeatCount="indefinite" />
              </circle>
              <circle cx="633" cy="480" r="1.2" fill="#22c55e">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="0.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="638" cy="480" r="1.2" fill="#22c55e">
                <animate attributeName="opacity" values="1;0.4;1" dur="0.5s" repeatCount="indefinite" />
              </circle>
              <text x="610" y="487" fill="#94a3b8" fontSize="4.5" fontFamily="monospace" fontWeight="bold">
                AMITEL 10G
              </text>

              {/* Relay Mast Structural Legs */}
              <line x1="612" y1="474" x2="623" y2="365" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="638" y1="474" x2="627" y2="365" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />

              {/* Cross Struts */}
              <line x1="615" y1="445" x2="635" y2="445" stroke="#ee1c25" strokeWidth="1.4" />
              <line x1="618" y1="418" x2="632" y2="418" stroke="#0f172a" strokeWidth="1.4" />
              <line x1="621" y1="390" x2="629" y2="390" stroke="#ee1c25" strokeWidth="1.4" />

              {/* Diagonal X-Braces */}
              <line x1="612" y1="474" x2="635" y2="445" stroke="#ef4444" strokeWidth="1" opacity="0.75" />
              <line x1="638" y1="474" x2="615" y2="445" stroke="#ef4444" strokeWidth="1" opacity="0.75" />
              <line x1="615" y1="445" x2="632" y2="418" stroke="#ef4444" strokeWidth="1" opacity="0.75" />
              <line x1="635" y1="445" x2="618" y2="418" stroke="#ef4444" strokeWidth="1" opacity="0.75" />
              <line x1="618" y1="418" x2="629" y2="390" stroke="#ef4444" strokeWidth="1" opacity="0.75" />
              <line x1="632" y1="418" x2="621" y2="390" stroke="#ef4444" strokeWidth="1" opacity="0.75" />

              {/* Directional Wi-Fi 6 Antennas */}
              <rect x="618" y="370" width="2.5" height="12" rx="1" fill="#ffffff" stroke="#ee1c25" strokeWidth="1" />
              <rect x="629.5" y="370" width="2.5" height="12" rx="1" fill="#ffffff" stroke="#ee1c25" strokeWidth="1" />

              {/* Relay Microwave Dish Pointed to Main Tower */}
              <ellipse cx="635" cy="395" rx="2.8" ry="5.5" fill="#ffffff" stroke="#ee1c25" strokeWidth="1.4" />
              <line x1="629" y1="395" x2="635" y2="395" stroke="#ee1c25" strokeWidth="1.4" />

              {/* Mast Spire */}
              <line x1="625" y1="365" x2="625" y2="340" stroke="#dc2626" strokeWidth="2.2" />
              {/* Green Beacon */}
              <circle cx="625" cy="340" r="3" fill="#22c55e" />
              <circle cx="625" cy="340" r="1.2" fill="#ffffff" />
              <circle cx="625" cy="340" r="7" fill="#22c55e" opacity="0.3">
                <animate attributeName="r" values="3;9;3" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0.1;0.5" dur="1.5s" repeatCount="indefinite" />
              </circle>

              {/* Wi-Fi Waves Emitting from Relay Hub */}
              <path d="M 616, 334 A 10 10 0 0 1 634, 334" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round">
                <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite" begin="0s" />
              </path>
              <path d="M 609, 327 A 18 18 0 0 1 641, 327" fill="none" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round">
                <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite" begin="0.35s" />
              </path>
              <path d="M 602, 320 A 26 26 0 0 1 648, 320" fill="none" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round">
                <animate attributeName="opacity" values="0.15;0.8;0.15" dur="1.8s" repeatCount="indefinite" begin="0.7s" />
              </path>
            </g>

            {/* ======================================================== */}
            {/* NODE 1: MAIN CARRIER TELECOM TOWER (X=805, Tall & Bold)   */}
            {/* ======================================================== */}
            <g id="mainCarrierTower">
              {/* Foundation Ground Pad */}
              <rect x="760" y="490" width="90" height="4" rx="2" fill="#cbd5e1" />
              <circle cx="775" cy="490" r="3.5" fill="#475569" />
              <circle cx="835" cy="490" r="3.5" fill="#475569" />

              {/* Main Structural Legs */}
              <line x1="775" y1="490" x2="802" y2="325" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="835" y1="490" x2="808" y2="325" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />

              {/* Horizontal Cross Struts */}
              <line x1="781" y1="450" x2="829" y2="450" stroke="#ee1c25" strokeWidth="1.8" />
              <line x1="788" y1="410" x2="822" y2="410" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="795" y1="368" x2="815" y2="368" stroke="#ee1c25" strokeWidth="1.8" />
              <line x1="800" y1="325" x2="810" y2="325" stroke="#0f172a" strokeWidth="2" />

              {/* Diagonal X-Bracing */}
              <line x1="775" y1="490" x2="829" y2="450" stroke="#ef4444" strokeWidth="1.2" opacity="0.8" />
              <line x1="835" y1="490" x2="781" y2="450" stroke="#ef4444" strokeWidth="1.2" opacity="0.8" />

              <line x1="781" y1="450" x2="822" y2="410" stroke="#ef4444" strokeWidth="1.2" opacity="0.8" />
              <line x1="829" y1="450" x2="788" y2="410" stroke="#ef4444" strokeWidth="1.2" opacity="0.8" />

              <line x1="788" y1="410" x2="815" y2="368" stroke="#ef4444" strokeWidth="1.2" opacity="0.8" />
              <line x1="822" y1="410" x2="795" y2="368" stroke="#ef4444" strokeWidth="1.2" opacity="0.8" />

              <line x1="795" y1="368" x2="810" y2="325" stroke="#ef4444" strokeWidth="1.2" opacity="0.8" />
              <line x1="815" y1="368" x2="800" y2="325" stroke="#ef4444" strokeWidth="1.2" opacity="0.8" />

              {/* Sector Antennas (Directional panels) */}
              <rect x="793" y="330" width="3.2" height="15" rx="1.5" fill="#ffffff" stroke="#ee1c25" strokeWidth="1.2" />
              <rect x="814" y="330" width="3.2" height="15" rx="1.5" fill="#ffffff" stroke="#ee1c25" strokeWidth="1.2" />

              {/* Microwave Drum Dishes */}
              <ellipse cx="787" cy="405" rx="3.5" ry="7" fill="#ffffff" stroke="#ee1c25" strokeWidth="1.5" />
              <line x1="787" y1="405" x2="792" y2="405" stroke="#ee1c25" strokeWidth="1.5" />

              <ellipse cx="823" cy="405" rx="3.5" ry="7" fill="#ffffff" stroke="#ee1c25" strokeWidth="1.5" />
              <line x1="818" y1="405" x2="823" y2="405" stroke="#ee1c25" strokeWidth="1.5" />

              {/* Backhaul Microwave Dish Connected to Node 2 */}
              <ellipse cx="795" cy="395" rx="3.2" ry="6" fill="#ffffff" stroke="#dc2626" strokeWidth="1.6" />

              {/* Mast Spire & Antenna Apex */}
              <line x1="805" y1="325" x2="805" y2="280" stroke="#dc2626" strokeWidth="2.5" />
              <line x1="801" y1="298" x2="809" y2="298" stroke="#dc2626" strokeWidth="1.8" />

              {/* Summit Red Aviation Beacon */}
              <circle cx="805" cy="280" r="3.5" fill="#dc2626" />
              <circle cx="805" cy="280" r="1.5" fill="#ffffff" />
              <circle cx="805" cy="280" r="9" fill="#ee1c25" opacity="0.4">
                <animate attributeName="r" values="3.5;11;3.5" dur="1.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.6;0.1;0.6" dur="1.8s" repeatCount="indefinite" />
              </circle>

              {/* Wi-Fi Signal Arcs Radiating Upwards */}
              <path
                d="M 793, 272 A 14 14 0 0 1 817, 272"
                fill="none"
                stroke="#ee1c25"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <animate attributeName="opacity" values="0.25;1;0.25" dur="2s" repeatCount="indefinite" begin="0s" />
              </path>

              <path
                d="M 784, 263 A 25 25 0 0 1 826, 263"
                fill="none"
                stroke="#ee1c25"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <animate attributeName="opacity" values="0.2;1;0.2" dur="2s" repeatCount="indefinite" begin="0.4s" />
              </path>

              <path
                d="M 775, 254 A 36 36 0 0 1 835, 254"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <animate attributeName="opacity" values="0.15;0.9;0.15" dur="2s" repeatCount="indefinite" begin="0.8s" />
              </path>

              <path
                d="M 765, 245 A 48 48 0 0 1 845, 245"
                fill="none"
                stroke="#f87171"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <animate attributeName="opacity" values="0.1;0.75;0.1" dur="2s" repeatCount="indefinite" begin="1.2s" />
              </path>
            </g>

            {/* Optical Termination Base Hub */}
            <circle cx="805" cy="490" r="5" fill="#ffffff" stroke="#dc2626" strokeWidth="2.5" />
            <circle cx="805" cy="490" r="2" fill="#dc2626" />
          </svg>
        </div>

        {/* ======================================================== */}
        {/* AUTHENTIC FLOATING STAT CHIPS & NUMBERS FROM AMITEL.IN   */}
        {/* Short words, icons, and enterprise carrier metrics       */}
        {/* ======================================================== */}

        {/* CHIP 1: 99.9% SLA Uptime (Top-Center) */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[12%] right-[30%] xl:right-[34%] z-20 hidden lg:flex items-center gap-3 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.06)] border border-slate-200/80 hover:border-red-200 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-black text-slate-900 leading-none">99.9%</span>
              <span className="text-[9px] font-extrabold uppercase bg-emerald-100/80 text-emerald-700 px-1.5 py-0.5 rounded leading-none">
                SLA UPTIME
              </span>
            </div>
            <span className="text-[11px] text-slate-500 font-medium block mt-1 leading-none">
              High-Availability Guarantee
            </span>
          </div>
        </motion.div>

        {/* CHIP 2: 10 Gbps Symmetrical Pipe (Upper-Right, Above Main Tower) */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[16%] right-3 sm:right-6 lg:right-8 z-20 hidden lg:flex items-center gap-3 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.06)] border border-slate-200/80 hover:border-red-200 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-red-50 text-amitel-red flex items-center justify-center flex-shrink-0 group-hover:bg-amitel-red group-hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-black text-amitel-red leading-none">10 Gbps</span>
              <span className="text-[9px] font-extrabold uppercase bg-red-100 text-amitel-red px-1.5 py-0.5 rounded leading-none">
                1:1 FIBER
              </span>
            </div>
            <span className="text-[11px] text-slate-500 font-medium block mt-1 leading-none">
              Unshared Symmetrical Pipe
            </span>
          </div>
        </motion.div>

        {/* CHIP 3: < 2.5ms Core Latency (Mid-Left between Text & Router) */}
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[44%] right-[24%] xl:right-[28%] z-20 hidden lg:flex items-center gap-3 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.06)] border border-slate-200/80 hover:border-red-200 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-black text-slate-900 leading-none">&lt; 2.5ms</span>
              <span className="text-[9px] font-extrabold uppercase bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded leading-none">
                INTRA-NCR
              </span>
            </div>
            <span className="text-[11px] text-slate-500 font-medium block mt-1 leading-none">
              Direct Optical Ring
            </span>
          </div>
        </motion.div>

        {/* CHIP 4: 24/7 Live Carrier NOC (Lower-Middle near Conduit) */}
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[12%] right-3 sm:right-6 lg:right-8 z-20 hidden lg:flex items-center gap-3 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.06)] border border-slate-200/80 hover:border-red-200 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center flex-shrink-0 relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-black text-slate-900 leading-none">24/7/365</span>
              <span className="text-[9px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded leading-none flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                LIVE NOC
              </span>
            </div>
            <span className="text-[11px] text-slate-500 font-medium block mt-1 leading-none">
              Dedicated Enterprise Engineers
            </span>
          </div>
        </motion.div>

        {/* Hero Content Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 max-w-2xl py-10 sm:py-14 lg:py-16"
        >
          {/* Eyebrow Pill with Live Metro Node Ticker */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-red-200/80 shadow-sm text-xs font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-amitel-red font-bold">Amitel Optical Backbone</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600 font-medium">
              {activeNode.name} ({activeNode.ping})
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-amitel-navy tracking-tight leading-[1.12] mb-6">
            Your business deserves a <span className="text-amitel-red">stronger connection.</span>
          </h1>

          {/* Supporting Paragraph */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-8 max-w-xl">
            Delhi-NCR&apos;s dedicated B2B optical carrier delivering guaranteed 1:1 unconstrained symmetrical leased lines, campus-wide high-density Wi-Fi 6 mesh, and redundant DWDM routing.
          </p>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 mb-10">
            <Button
              variant="primary"
              href="#solutions"
            >
              <span>Explore solutions</span>
              <svg
                className="w-4 h-4 ml-0.5"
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

            <Button
              variant="secondary"
              href="#feasibility"
            >
              <svg className="w-4 h-4 text-amitel-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              <span>Check Fiber Feasibility</span>
            </Button>
          </div>

          {/* Trust Checkpoints Row */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-red-100 text-amitel-red flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
              <span>1:1 Symmetrical Bandwidth</span>
            </div>
            <span className="text-slate-300 font-bold">•</span>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-red-100 text-amitel-red flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
              <span>Sub-5ms Intra-NCR Latency</span>
            </div>
            <span className="text-slate-300 font-bold">•</span>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-red-100 text-amitel-red flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
              <span>24/7 Proactive NOC Monitoring</span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
