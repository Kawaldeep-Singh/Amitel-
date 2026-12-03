import React from "react";
import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";

const NETWORK_POINTS = [
  "Dedicated fiber last mile",
  "Redundant upstream connectivity",
  "24/7 NOC monitoring",
  "Static IP and BGP support",
];

export default function OurNetwork() {
  return (
    <section
      id="network-infra"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <SectionHeader
              align="left"
              eyebrow="Our Network"
              title="Built on Enterprise-Grade Fiber Infrastructure"
              className="mb-6"
            />

            <ul className="space-y-3.5 mb-8">
              {NETWORK_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-xl bg-red-50 text-amitel-red flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-amitel-navy">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <Button variant="primary" href="/#plans">
              <span>View Internet Leased Line Plans</span>
            </Button>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-100">
                <ImageOrPlaceholder
                  src="/images/about/about-infra.jpg"
                  alt="Enterprise fiber infrastructure and network equipment rack"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* 2 small floating stat chips on top of the image */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 bg-white/95 backdrop-blur-sm px-3.5 py-2.5 rounded-xl shadow-md border border-slate-200/90">
                <span className="text-xs sm:text-sm font-extrabold text-amitel-navy block leading-tight">
                  [X] Gbps Capacity
                </span>
              </div>

              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 bg-white/95 backdrop-blur-sm px-3.5 py-2.5 rounded-xl shadow-md border border-slate-200/90">
                <span className="text-xs sm:text-sm font-extrabold text-amitel-red block leading-tight">
                  [X] Cities Covered
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
