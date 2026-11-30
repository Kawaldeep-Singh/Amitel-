"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What is an Internet Leased Line?",
    answer:
      "An Internet Leased Line (ILL) is a dedicated, unshared optical fiber circuit established exclusively between your business premises and our telecom core. Unlike consumer connections, 100% of the purchased bandwidth is reserved entirely for your domain, delivering permanent high-speed connectivity with zero contention.",
  },
  {
    question: "How is ILL different from broadband?",
    answer:
      "Retail broadband connects dozens of local users through a single shared splitter (1:30+ contention) with heavily restricted upload speeds. An Internet Leased Line provides dedicated 1:1 bandwidth, 100% symmetrical upload and download speeds, a legally binding 99.9% uptime SLA, and direct 24/7 access to NOC engineers.",
  },
  {
    question: "Is there any data cap or FUP?",
    answer:
      "No, absolutely zero. Amitel Internet Leased Lines come with completely unconstrained usage — no Fair Usage Policy (FUP), no daily thresholds, and no peak-hour speed throttling. Your enterprise can transfer terabytes of mission-critical data around the clock at constant maximum throughput.",
  },
  {
    question: "How long does installation take?",
    answer:
      "For pre-lit commercial buildings and IT parks across Delhi-NCR (including Noida Sector 62/63/125/135 and Gurugram Cyber Hub), deployment is typically completed within 24 to 48 hours. For buildings requiring new dark fiber line trenching, standard installation takes 3 to 5 business days following site survey.",
  },
  {
    question: "What bandwidth should my business choose?",
    answer:
      "Your optimal bandwidth depends on team size and workload: Starter (20–50 Mbps) suits 10–25 users for standard SaaS and VoIP; Business (100 Mbps) powers 25–100 users running concurrent video conferencing and cloud ERP; Enterprise (500 Mbps to 1 Gbps+) is engineered for 100+ users, continuous backups, and high-density campuses.",
  },
  {
    question: "Do you provide a static IP?",
    answer:
      "Yes. Every Amitel Internet Leased Line includes usable, clean static IPv4 addresses (such as a /29 subnet pool) at no extra charge. Static public IPs are essential for hosting on-premise servers, configuring site-to-site VPNs, PBX telephony, biometrics, and secure remote desktop access.",
  },
  {
    question: "What happens if my connection goes down?",
    answer:
      "Our central NOC in Noida proactively monitors your circuit 24/7/365. In the unlikely event of physical fiber cuts, traffic automatically switches through redundant secondary routes, while on-ground optical OTDR splicing teams are dispatched immediately under our strict Mean-Time-to-Restore (MTTR) SLA.",
  },
  {
    question: "Can I upgrade bandwidth later?",
    answer:
      "Yes, bandwidth upgrades are seamless and virtually instantaneous. Because our on-premises CPE fiber termination supports up to 10 Gbps, your connection can be scaled up on demand remotely within 2 hours without replacing any physical cabling or interrupting office operations.",
  },
  {
    question: "Do you provide Managed Wi-Fi and firewall along with ILL?",
    answer:
      "Yes. Amitel provides complete enterprise turnkey networking. We engineer and manage high-density Wi-Fi 6 mesh networks with zero dead-zone roaming, deploy Next-Generation Firewalls (NGFW) with DDoS mitigation, and manage structured office rack switching alongside your leased line.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Getting a quote is fast and simple: submit your office address and bandwidth requirement through our online Feasibility Check form or call our direct engineering desk at +91 76782 09090. Our network team verifies optical coverage and provides an official commercial quote within 15 minutes.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  // Structured Schema Markup (JSON-LD) for Search Engine Rich Snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80 relative" id="faq">
      {/* FAQ Schema Markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <SectionHeader
            eyebrow="Got Questions?"
            title={
              <>
                Frequently Asked <span className="text-amitel-red">Questions</span>
              </>
            }
            subtitle="Everything you need to know about Amitel's Internet Leased Lines, deployment timelines, SLAs, and technical support."
            align="center"
          />

          {/* Accordion List (One open at a time, smooth animation) */}
          <div className="flex flex-col gap-3.5 sm:gap-4">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl transition-all duration-200 overflow-hidden border ${
                    isOpen
                      ? "bg-red-50/20 border-red-200/90 shadow-sm"
                      : "bg-white border-slate-200/80 hover:border-slate-300"
                  }`}
                >
                  <button
                    className="w-full p-5 sm:p-6 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3.5 pr-4">
                      <span className="text-xs font-mono font-bold text-slate-400 shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-sm sm:text-base font-bold transition-colors leading-snug ${
                          isOpen ? "text-amitel-red" : "text-amitel-navy group-hover:text-amitel-red"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    {/* Circular Chevron Toggle Icon */}
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "bg-amitel-red text-white rotate-180 shadow-sm"
                          : "bg-slate-100 text-slate-500 group-hover:bg-red-50 group-hover:text-amitel-red"
                      }`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-red-100/60 font-normal">
                          <div className="pt-3.5">{faq.answer}</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* ======================================================== */}
          {/* BOTTOM CTA: "Still have questions? Talk to our expert"   */}
          {/* ======================================================== */}
          <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center relative overflow-hidden">
            <div className="max-w-xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 mb-3 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Direct NOC Line • Zero IVR Queue</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-amitel-navy tracking-tight">
                Still have questions? <span className="text-amitel-red">Talk to our expert.</span>
              </h3>

              <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed mt-2 mb-6">
                Our network engineers in Noida Sector 8 are available 24/7 to answer technical queries, verify building risers, or plan custom RFPs.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <Button
                  variant="primary"
                  href="tel:+917678209090"
                  className="!px-6 !py-3 text-xs"
                >
                  <svg className="w-4 h-4 fill-current rotate-[12deg]" viewBox="0 0 24 24">
                    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <span>Call +91 76782 09090</span>
                </Button>

                <Button
                  variant="secondary"
                  href="#feasibility"
                  className="!px-6 !py-3 text-xs"
                >
                  <span>Check Fiber Feasibility</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
