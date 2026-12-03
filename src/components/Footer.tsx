"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function Footer() {
  const currentYear = 2026;

  return (
    <>
      <footer className="w-full bg-[#090f1d] text-slate-300 pt-14 pb-8 border-t border-slate-800/80 font-sans relative overflow-hidden">
        {/* ======================================================== */}
        {/* BACKGROUND: AMITEL WATERMARK + SUBTLE NETWORKING ANIMATION */}
        {/* ======================================================== */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          {/* Subtle Fiber Mesh Grid */}
          <div className="absolute inset-0 bg-fiber-grid-dark opacity-20" />

          {/* AMITEL Clean Subtle Watermark Typography */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <span className="text-[13vw] font-black tracking-[0.18em] uppercase text-white/[0.035] leading-none select-none font-sans whitespace-nowrap">
              AMITEL
            </span>
          </div>

          {/* Subtle Networking Animation SVG */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
            viewBox="0 0 1200 360"
            preserveAspectRatio="none"
          >
            {/* Static Subtle Network Grid Lines */}
            <line x1="0" y1="120" x2="1200" y2="120" stroke="#334155" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="6 6" />
            <line x1="0" y1="240" x2="1200" y2="240" stroke="#334155" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="6 6" />
            
            {/* Diagonal Interconnect Beams */}
            <line x1="180" y1="120" x2="360" y2="240" stroke="#334155" strokeWidth="1" strokeOpacity="0.3" />
            <line x1="520" y1="120" x2="720" y2="240" stroke="#334155" strokeWidth="1" strokeOpacity="0.3" />
            <line x1="860" y1="120" x2="1020" y2="240" stroke="#334155" strokeWidth="1" strokeOpacity="0.3" />

            {/* Animated Data Packets / Fiber Light Pulses */}
            {/* Pulse 1: Horizontal Top Line */}
            <circle r="3" fill="#ee1c25">
              <animateMotion
                path="M 0,120 L 1200,120"
                dur="9s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Pulse 2: Horizontal Bottom Line (Reverse) */}
            <circle r="3" fill="#38bdf8">
              <animateMotion
                path="M 1200,240 L 0,240"
                dur="11s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Pulse 3: Diagonal Transfer */}
            <circle r="2.5" fill="#ee1c25">
              <animateMotion
                path="M 180,120 L 360,240"
                dur="5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Network Nodes with Soft Beacon Signal Ripples */}
            {/* Node 1 */}
            <g transform="translate(180, 120)">
              <circle r="3" fill="#ee1c25" />
              <circle r="3" fill="none" stroke="#ee1c25" strokeWidth="1.2">
                <animate attributeName="r" from="3" to="18" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.8" to="0" dur="3s" repeatCount="indefinite" />
              </circle>
            </g>

            {/* Node 2 */}
            <g transform="translate(520, 120)">
              <circle r="3" fill="#38bdf8" />
              <circle r="3" fill="none" stroke="#38bdf8" strokeWidth="1.2">
                <animate attributeName="r" from="3" to="18" dur="3.6s" begin="1s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.8" to="0" dur="3.6s" begin="1s" repeatCount="indefinite" />
              </circle>
            </g>

            {/* Node 3 */}
            <g transform="translate(860, 120)">
              <circle r="3" fill="#ee1c25" />
              <circle r="3" fill="none" stroke="#ee1c25" strokeWidth="1.2">
                <animate attributeName="r" from="3" to="18" dur="4s" begin="0.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.8" to="0" dur="4s" begin="0.5s" repeatCount="indefinite" />
              </circle>
            </g>

            {/* Node 4 (Bottom line) */}
            <g transform="translate(360, 240)">
              <circle r="3" fill="#38bdf8" />
              <circle r="3" fill="none" stroke="#38bdf8" strokeWidth="1.2">
                <animate attributeName="r" from="3" to="18" dur="3.4s" begin="1.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.8" to="0" dur="3.4s" begin="1.8s" repeatCount="indefinite" />
              </circle>
            </g>

            {/* Node 5 (Bottom line) */}
            <g transform="translate(720, 240)">
              <circle r="3" fill="#ee1c25" />
              <circle r="3" fill="none" stroke="#ee1c25" strokeWidth="1.2">
                <animate attributeName="r" from="3" to="18" dur="3.8s" begin="2.2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.8" to="0" dur="3.8s" begin="2.2s" repeatCount="indefinite" />
              </circle>
            </g>
          </svg>
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10">
            {/* Column 1: Logo, Bio & Socials (lg:col-span-4) */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <Link className="inline-block mb-4" href="/">
                  <Image
                    src="/Asset 1.webp"
                    alt="Amitel - Next Level Network Solutions"
                    width={1200}
                    height={348}
                    className="h-[40px] sm:h-[45px] w-auto object-contain"
                  />
                </Link>
                <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
                  Delhi-NCR&apos;s leading Category-A ISP providing dedicated 1:1 Internet Leased Lines, Managed Wi-Fi, and enterprise networking solutions backed by contractual SLAs.
                </p>

                {/* Social Media Links */}
                <div className="flex items-center space-x-3">
                  <a
                    href="https://www.linkedin.com/in/amitel-business-1b8843266/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-amitel-red hover:bg-amitel-red flex items-center justify-center transition-colors"
                    aria-label="Amitel on LinkedIn"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.facebook.com/profile.php?id=100090391782477"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-amitel-red hover:bg-amitel-red flex items-center justify-center transition-colors"
                    aria-label="Amitel on Facebook"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>

                  <a
                    href="https://twitter.com/Amitel_internet"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-amitel-red hover:bg-amitel-red flex items-center justify-center transition-colors"
                    aria-label="Amitel on X (Twitter)"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.instagram.com/amitel_business/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-amitel-red hover:bg-amitel-red flex items-center justify-center transition-colors"
                    aria-label="Amitel on Instagram"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: Internet Leased Line Solution (lg:col-span-3) */}
            <div className="lg:col-span-3">
              <h4 className="text-white font-semibold text-sm mb-4">
                Internet Leased Line Solution
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link href="/internet-leased-line" className="hover:text-white transition-colors">
                    Internet Leased Line
                  </Link>
                </li>
                <li>
                  <Link href="/managed-internet-leased-line" className="hover:text-white transition-colors">
                    Managed Internet Leased Line
                  </Link>
                </li>
                <li>
                  <Link href="/#solutions" className="hover:text-white transition-colors">
                    Managed Office Wi-Fi
                  </Link>
                </li>
                <li>
                  <Link href="/#solutions" className="hover:text-white transition-colors">
                    Office Network Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/#solutions" className="hover:text-white transition-colors">
                    Security &amp; Firewall Solutions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Company (lg:col-span-2) */}
            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-sm mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link href="/about-us" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <a href="#feasibility" className="hover:text-white transition-colors">
                    Coverage &amp; Feasibility
                  </a>
                </li>
                <li>
                  <Link href="/#comparison" className="hover:text-white transition-colors">
                    SLA Commitment
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="hover:text-white transition-colors">
                    FAQs
                  </Link>
                </li>
                <li>
                  <a href="#feasibility" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Info (lg:col-span-3) */}
            <div className="lg:col-span-3">
              <h4 className="text-white font-semibold text-sm mb-4">
                Contact Us
              </h4>
              <div className="space-y-3.5 text-sm text-slate-400">
                {/* 24/7 Call */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 text-emerald-400 mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Call Us 24/7</span>
                    <a href="tel:+917678209090" className="text-white font-semibold hover:text-amitel-red transition-colors">
                      +91 7678209090
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3 pt-0.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 text-amitel-red mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    C25, 1st Floor, C Block, Sector 8, Noida, Uttar Pradesh 201301
                  </p>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3 pt-0.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 text-blue-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <a href="mailto:info@amitel.in" className="text-xs text-slate-300 hover:text-white transition-colors">
                    info@amitel.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {currentYear} Amitel. All rights reserved. DoT Category-A ISP Licensed.</p>
            <div className="flex items-center space-x-6 text-[11px]">
              <Link href="/#faq" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
              <span>•</span>
              <Link href="/#faq" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
              <span>•</span>
              <Link href="/#comparison" className="hover:text-slate-300 transition-colors">SLA Commitment</Link>
            </div>
          </div>
        </Container>
      </footer>

      {/* ======================================================== */}
      {/* FLOATING WHATSAPP & PHONE CALL ACTION DOCK (Fixed Bottom-Right) */}
      {/* ======================================================== */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5 select-none pointer-events-auto">
        {/* Floating WhatsApp Action Button */}
        <a
          href="https://wa.me/917678209090?text=Hi%20Amitel%20Team%2C%20I%20would%20like%20to%20enquire%20about%20an%20Internet%20Leased%20Line."
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-md hover:shadow-lg shadow-black/20 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          aria-label="Chat with Amitel on WhatsApp"
        >
          {/* Official WhatsApp Vector Icon */}
          <svg
            className="w-5 h-5 sm:w-5.5 sm:h-5.5 fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>

          {/* Simple Clean Desktop Tooltip */}
          <span className="hidden sm:group-hover:inline-block absolute right-full mr-2.5 top-1/2 -translate-y-1/2 bg-slate-900/95 text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-md whitespace-nowrap border border-slate-700 pointer-events-none">
            WhatsApp Us
          </span>
        </a>

        {/* Floating Phone Call Action Button */}
        <a
          href="tel:+917678209090"
          className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-slate-900 hover:bg-amitel-red text-white shadow-md hover:shadow-lg shadow-black/20 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer border border-slate-700/80"
          aria-label="Call Amitel 24/7 Support Desk"
        >
          {/* Crisp Call Icon */}
          <svg
            className="w-4.5 h-4.5 sm:w-5 sm:h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            <path d="M14.05 2a9 9 0 0 1 8 7.94" />
            <path d="M14.05 6A5 5 0 0 1 18 10" />
          </svg>

          {/* Simple Clean Desktop Tooltip */}
          <span className="hidden sm:group-hover:inline-block absolute right-full mr-2.5 top-1/2 -translate-y-1/2 bg-slate-900/95 text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-md whitespace-nowrap border border-slate-700 pointer-events-none">
            +91 76782 09090
          </span>
        </a>
      </div>
    </>
  );
}
