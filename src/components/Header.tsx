"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isIllActive = pathname === "/internet-leased-line";
  const isManagedIllActive = pathname === "/managed-internet-leased-line";

  useEffect(() => {
    const handleScroll = () => {
      // Trigger white background when scrolled more than 20px
      setIsScrolled(window.scrollY > 20);
    };

    // Check initial scroll position
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${
        isScrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.07)]"
          : "bg-transparent border-b border-transparent shadow-none"
      }`}
    >
      <Container
        className={`flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "h-[74px] sm:h-[78px]" : "h-[84px] sm:h-[90px]"
        }`}
      >
        {/* Brand Logo - Stacked Amitel Logo */}
        <div className="flex items-center">
          <Link className="flex items-center group py-1" href="/">
            <div className="relative transition-transform duration-200 group-hover:scale-105">
              <Image
                alt="Amitel - Next Level Network Solutions"
                className="h-[40px] sm:h-[45px] w-auto object-contain drop-shadow-sm"
                src="/Asset 2.webp"
                width={1200}
                height={348}
                priority
              />
            </div>
          </Link>
        </div>

        {/* Center Navigation Links - High Contrast & Clearly Visible */}
        <nav className="hidden lg:flex items-center space-x-3.5 xl:space-x-4 2xl:space-x-7 text-[13.5px] xl:text-[14px] 2xl:text-[15px] font-semibold whitespace-nowrap">
          {/* Solutions with Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setSolutionsDropdownOpen(true)}
            onMouseLeave={() => setSolutionsDropdownOpen(false)}
          >
            <Link
              href="/#solutions"
              className="flex items-center gap-1.5 py-2 group transition-colors"
            >
              <span className="text-slate-900 group-hover:text-amitel-red transition-colors">
                Solutions
              </span>
              <svg
                className={`w-3.5 h-3.5 text-slate-600 transition-transform duration-200 group-hover:text-amitel-red ${
                  solutionsDropdownOpen ? "rotate-180 text-amitel-red" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
              </svg>
            </Link>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {solutionsDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute left-0 mt-1 w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 p-3.5 z-50"
                >
                  <div className="px-3 pt-1 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Internet Leased Line Solution
                  </div>

                  <Link
                    href="/internet-leased-line"
                    onClick={() => setSolutionsDropdownOpen(false)}
                    className={`flex items-start gap-3.5 p-3 rounded-xl transition-all duration-200 group ${
                      isIllActive
                        ? "bg-red-50/90 border border-red-200/80"
                        : "hover:bg-red-50/70"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all shadow-sm ${
                        isIllActive
                          ? "bg-amitel-red text-white"
                          : "bg-red-100/90 text-amitel-red group-hover:bg-amitel-red group-hover:text-white"
                      }`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" x2="22" y1="12" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </div>
                    <div>
                      <span
                        className={`font-bold text-sm block transition-colors ${
                          isIllActive
                            ? "text-amitel-red"
                            : "text-slate-900 group-hover:text-amitel-red"
                        }`}
                      >
                        Internet Leased Line
                      </span>
                      <span className="text-slate-500 text-xs leading-relaxed block mt-0.5">
                        1:1 unconstrained symmetrical enterprise optical fiber
                      </span>
                    </div>
                  </Link>

                  <Link
                    href="/managed-internet-leased-line"
                    onClick={() => setSolutionsDropdownOpen(false)}
                    className={`flex items-start gap-3.5 p-3 rounded-xl transition-all duration-200 group ${
                      isManagedIllActive
                        ? "bg-red-50/90 border border-red-200/80"
                        : "hover:bg-red-50/70"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all shadow-sm ${
                        isManagedIllActive
                          ? "bg-amitel-red text-white"
                          : "bg-red-100/90 text-amitel-red group-hover:bg-amitel-red group-hover:text-white"
                      }`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="3" y="4" width="18" height="12" rx="2" />
                        <path d="M7 20h10M12 16v4" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div>
                      <span
                        className={`font-bold text-sm block transition-colors ${
                          isManagedIllActive
                            ? "text-amitel-red"
                            : "text-slate-900 group-hover:text-amitel-red"
                        }`}
                      >
                        Managed Internet Leased Line
                      </span>
                      <span className="text-slate-500 text-xs leading-relaxed block mt-0.5">
                        Fixed monthly fully-managed network with zero CAPEX
                      </span>
                    </div>
                  </Link>

                  <div className="my-1.5 border-t border-slate-100" />

                  <Link
                    href="/#solutions"
                    onClick={() => setSolutionsDropdownOpen(false)}
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-red-50/70 transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-red-100/90 text-amitel-red flex items-center justify-center flex-shrink-0 group-hover:bg-amitel-red group-hover:text-white transition-all shadow-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path d="M5 12.55a11 11 0 0 1 14.08 0" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M1.42 9a16 16 0 0 1 21.16 0" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" strokeLinecap="round" strokeLinejoin="round" />
                        <line strokeLinecap="round" strokeWidth="3" x1="12" x2="12.01" y1="20" y2="20" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-sm block group-hover:text-amitel-red transition-colors">
                        Managed Office Wi-Fi
                      </span>
                      <span className="text-slate-500 text-xs leading-relaxed block mt-0.5">
                        High-density campus wireless &amp; zero dead zone roaming
                      </span>
                    </div>
                  </Link>

                  <Link
                    href="/#solutions"
                    onClick={() => setSolutionsDropdownOpen(false)}
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-red-50/70 transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-red-100/90 text-amitel-red flex items-center justify-center flex-shrink-0 group-hover:bg-amitel-red group-hover:text-white transition-all shadow-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="5" r="2.5" />
                        <circle cx="6" cy="18" r="2.5" />
                        <circle cx="18" cy="18" r="2.5" />
                        <line x1="12" x2="6" y1="7.5" y2="15.5" />
                        <line x1="12" x2="18" y1="7.5" y2="15.5" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-sm block group-hover:text-amitel-red transition-colors">
                        Network Infrastructure
                      </span>
                      <span className="text-slate-500 text-xs leading-relaxed block mt-0.5">
                        Multi-branch SD-WAN routing &amp; managed switching
                      </span>
                    </div>
                  </Link>

                  <Link
                    href="/#solutions"
                    onClick={() => setSolutionsDropdownOpen(false)}
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-red-50/70 transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-red-100/90 text-amitel-red flex items-center justify-center flex-shrink-0 group-hover:bg-amitel-red group-hover:text-white transition-all shadow-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-sm block group-hover:text-amitel-red transition-colors">
                        Security Solutions
                      </span>
                      <span className="text-slate-500 text-xs leading-relaxed block mt-0.5">
                        Next-Gen Firewall, DDoS defense &amp; CCTV surveillance
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            className="text-slate-900 hover:text-amitel-red transition-colors py-2"
            href="/about-us"
          >
            About Us
          </Link>
          <Link
            className="text-slate-900 hover:text-amitel-red transition-colors py-2"
            href="/#industries"
          >
            Industries
          </Link>
          <Link
            className="text-slate-900 hover:text-amitel-red transition-colors py-2"
            href="/#why-us"
          >
            Why Amitel
          </Link>
          <Link
            className="text-slate-900 hover:text-amitel-red transition-colors py-2"
            href="/#network"
          >
            Infrastructure
          </Link>
          <Link
            className="text-slate-900 hover:text-amitel-red transition-colors py-2"
            href="/#faq"
          >
            Resources
          </Link>
        </nav>

        {/* Right Actions: 24/7 SUPPORT Call Card + GET A CONSULTATION Button */}
        <div className="flex items-center space-x-4 2xl:space-x-6 shrink-0">
          {/* 24/7 Support Card (Hidden below xl to prevent mid-width overflow) */}
          <a
            className="hidden xl:flex items-center gap-3 text-slate-900 hover:text-amitel-red transition-all group"
            href="tel:+917678209090"
          >
            {/* Squircle with Phone Icon */}
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center text-slate-800 transition-all duration-300 shadow-sm ${
                isScrolled
                  ? "bg-[#edf2f7] group-hover:bg-red-50 group-hover:text-amitel-red"
                  : "bg-white/85 backdrop-blur-md border border-slate-200/80 group-hover:bg-white group-hover:text-amitel-red"
              }`}
            >
              <svg className="w-5 h-5 fill-current rotate-[12deg]" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
              </svg>
            </div>
            {/* Text Stack */}
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider leading-none mb-1">
                24/7 SUPPORT
              </span>
              <span className="text-[15px] font-extrabold text-slate-900 group-hover:text-amitel-red transition-colors leading-none tracking-tight">
                +91 76782 09090
              </span>
            </div>
          </a>

          {/* GET A CONSULTATION CTA Button */}
          <Button
            variant="primary"
            href="#feasibility"
            className="!px-4 xl:!px-5 2xl:!px-6 !py-3 text-xs whitespace-nowrap"
          >
            <span>GET A CONSULTATION</span>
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

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2.5 text-slate-900 hover:text-slate-950 focus:outline-none rounded-xl transition-colors ${
              isScrolled ? "hover:bg-slate-100" : "bg-white/80 backdrop-blur-md shadow-sm border border-slate-200/60"
            }`}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-slate-100 px-6 py-5 space-y-3.5 shadow-2xl"
          >
            <Link
              href="/#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-900 font-bold hover:text-amitel-red text-base"
            >
              Solutions
            </Link>
            <div className="pl-3 space-y-1 border-l-2 border-slate-100">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 pt-1">
                Internet Leased Line Solution
              </div>
              <Link
                href="/internet-leased-line"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 text-sm font-semibold ${
                  isIllActive ? "text-amitel-red" : "text-slate-700 hover:text-amitel-red"
                }`}
              >
                Internet Leased Line
              </Link>
              <Link
                href="/managed-internet-leased-line"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 text-sm font-semibold ${
                  isManagedIllActive ? "text-amitel-red" : "text-slate-700 hover:text-amitel-red"
                }`}
              >
                Managed Internet Leased Line
              </Link>
            </div>
            <Link
              href="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-900 font-bold hover:text-amitel-red text-base"
            >
              About Us
            </Link>
            <Link
              href="/#industries"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-900 font-bold hover:text-amitel-red text-base"
            >
              Industries
            </Link>
            <Link
              href="/#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-900 font-bold hover:text-amitel-red text-base"
            >
              Why Amitel
            </Link>
            <Link
              href="/#network"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-900 font-bold hover:text-amitel-red text-base"
            >
              Infrastructure
            </Link>
            <Link
              href="/#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-900 font-bold hover:text-amitel-red text-base"
            >
              Resources
            </Link>
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <a
                href="tel:+917678209090"
                className="flex items-center gap-3 py-2 text-sm font-bold text-slate-900"
              >
                <div className="w-10 h-10 rounded-xl bg-[#edf2f7] flex items-center justify-center text-slate-800">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">24/7 SUPPORT</span>
                  <span className="text-sm font-extrabold text-slate-900">+91 76782 09090</span>
                </div>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
