import React from "react";
import { Wifi, Layers, Zap, Server, Globe, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import type { PlanItem } from "@/data/ill";

const ICON_MAP = {
  wifi: Wifi,
  layers: Layers,
  zap: Zap,
  server: Server,
  globe: Globe,
};

interface PlansGridProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  plans: PlanItem[];
  serviceParam?: string;
}

export default function PlansGrid({
  eyebrow = "Plans",
  title,
  subtitle,
  plans,
  serviceParam = "ill",
}: PlansGridProps) {
  return (
    <section
      id="plans"
      className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80"
    >
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch pt-2">
          {plans.map((plan) => {
            const Icon = ICON_MAP[plan.iconName];
            return (
              <div
                key={plan.slug}
                className={`rounded-2xl bg-white flex flex-col justify-between p-5 relative transition-all duration-200 ${
                  plan.isPopular
                    ? "border-2 border-amitel-red shadow-xl lg:-translate-y-2 ring-1 ring-red-500/20"
                    : "border border-slate-200/90 shadow-sm hover:border-red-200 hover:shadow-md"
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap">
                    <span className="bg-amitel-red text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-xl shadow-md inline-block">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex-1 flex flex-col">
                  {/* Lucide Icon Box */}
                  <div className="w-12 h-12 rounded-xl bg-red-50 text-amitel-red flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Bandwidth Large Display */}
                  <h3 className="text-2xl sm:text-3xl font-black text-amitel-navy tracking-tight">
                    {plan.bandwidth}
                  </h3>

                  <p className="text-xs font-semibold text-amitel-red mt-1.5">
                    {plan.idealFor}
                  </p>

                  <div className="my-4 py-2.5 border-y border-slate-100">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Get Custom Quote
                    </span>
                  </div>

                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                    Best for:
                  </p>

                  <ul className="space-y-2.5 mb-6 flex-1">
                    {plan.bestFor.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                      >
                        <span className="w-4 h-4 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-2">
                  <Button
                    variant="primary"
                    href={`?service=${serviceParam}&plan=${plan.slug}#feasibility`}
                    fullWidth
                    className="!px-4 !py-3 text-xs"
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs sm:text-sm text-slate-600 font-medium">
          Need more than 1 Gbps? We offer up to 10 Gbps.{" "}
          <a
            href="#feasibility"
            className="text-amitel-red font-bold hover:text-amitel-red-dark underline underline-offset-4 transition-colors"
          >
            Talk to our experts
          </a>
        </p>
      </Container>
    </section>
  );
}
