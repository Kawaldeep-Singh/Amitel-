import React from "react";
import { FileText, MapPin, Wrench, ShieldCheck, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import type { ProcessStepItem } from "@/data/ill";

const STEP_ICONS = [FileText, MapPin, Wrench, ShieldCheck];

interface ProcessStepsProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  steps: ProcessStepItem[];
}

export default function ProcessSteps({
  eyebrow = "Fast-Track Deployment",
  title = "From Requirement to Live Fiber in 4 Steps",
  subtitle = "Simple, predictable provisioning handled by our local optical engineering team.",
  steps,
}: ProcessStepsProps) {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80 relative overflow-hidden">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          align="center"
        />

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block relative mb-14">
          <div className="absolute top-[28px] left-[12%] right-[12%] h-[2px] bg-slate-200 z-0">
            <div className="h-full bg-gradient-to-r from-amitel-red via-amitel-red to-red-300 w-full" />
          </div>

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {steps.map((s, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <div
                  key={s.step}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white border-2 border-amitel-red shadow-md flex items-center justify-center text-amitel-red relative z-10 group-hover:bg-amitel-red group-hover:text-white transition-colors duration-200">
                    <div className="flex flex-col items-center justify-center leading-none">
                      <span className="text-[10px] font-black tracking-wider uppercase mb-0.5">
                        {s.step}
                      </span>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-base font-extrabold text-amitel-navy mt-5 tracking-tight leading-snug">
                    {s.title}
                  </h3>

                  <p className="text-xs text-slate-500 font-normal leading-relaxed mt-2 max-w-[230px]">
                    {s.description}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-red-50 border border-red-100 text-amitel-red text-[11px] font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{s.timeline}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-8 border-l-2 border-red-200 space-y-9 ml-5 mb-12">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <div className="absolute -left-[49px] top-0 w-8 h-8 rounded-xl bg-white border-2 border-amitel-red text-amitel-red font-black text-xs flex items-center justify-center shadow-sm">
                {s.step}
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="text-base font-extrabold text-amitel-navy">
                  {s.title}
                </h3>
                <span className="text-[10px] font-bold text-amitel-red bg-red-50 px-2 py-0.5 rounded-xl border border-red-100">
                  {s.timeline}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {s.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <Button variant="primary" href="#feasibility">
            <span>Start Your Enquiry</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
