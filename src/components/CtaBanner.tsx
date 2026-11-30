"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

export default function CtaBanner() {
  return (
    <section className="w-full pb-16">
      <Container>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="p-space-xl md:p-margin bg-slate-950 text-white rounded-3xl shadow-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-space-xl relative overflow-hidden"
      >
        {/* Glow Beams */}
        <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-primary-container/20 rounded-full blur-[90px] pointer-events-none"></div>

        <div className="flex flex-col gap-space-xs max-w-xl relative z-10">
          <div className="inline-flex items-center gap-space-xs text-rose-400 font-label-sm text-label-sm uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-ping"></span>
            Direct Optical Connection
          </div>
          <h3 className="font-headline-xl text-headline-xl text-white font-extrabold tracking-tight leading-tight">
            Elevate your enterprise network infrastructure with zero downtime.
          </h3>
          <p className="font-body-md text-body-md text-slate-300 leading-relaxed">
            Connect your organization to the most reliable 1:1 dedicated optical core in the National Capital Region.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-space-md w-full md:w-auto relative z-10">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto text-center px-7 py-4 rounded-xl bg-primary-container text-white font-label-md text-label-md tracking-wide hover:bg-primary transition-all font-bold shadow-lg shadow-primary-container/30 cursor-pointer flex items-center justify-center gap-2"
            href="#feasibility"
          >
            <span>Get Instant Proposal</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto text-center px-6 py-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-label-md text-label-md tracking-wide hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
            href="tel:+917678209090"
          >
            <span className="material-symbols-outlined text-[18px] text-rose-400">call</span>
            <span>Call NOC: +91 7678209090</span>
          </motion.a>
        </div>
      </motion.div>
      </Container>
    </section>
  );
}
