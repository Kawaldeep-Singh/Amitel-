import React from "react";
import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";

const HIGHLIGHTS = [
  "Symmetric dedicated bandwidth",
  "99.9% SLA-backed uptime",
  "Dedicated relationship officer",
  "Fast deployment",
];

export default function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Story Image + Corner Badge */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-100">
                <ImageOrPlaceholder
                  src="/images/about/about-story.jpg"
                  alt="Amitel engineers configuring dedicated fiber connectivity for Delhi NCR offices"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 bg-white px-4 py-2.5 rounded-xl shadow-md border border-slate-200/90">
                <span className="text-xs sm:text-sm font-extrabold text-amitel-navy">
                  Since [YEAR]
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Copy, 2x2 Highlights & CTA */}
          <div className="lg:col-span-6">
            <SectionHeader
              align="left"
              eyebrow="Who We Are"
              title="A Local Team Behind Your Business Connectivity"
              className="mb-6"
            />

            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                Founded in [YEAR], Amitel is an enterprise connectivity and managed network provider built specifically for businesses operating across Delhi, Noida, Greater Noida, and Gurugram. We focus on delivering unshared 1:1 Internet Leased Lines and reliable campus networking backed by responsive local field engineers.
              </p>
              <p>
                From corporate offices and IT companies to schools, hospitals, and manufacturing plants, our team works closely with each client from site feasibility to day-to-day network monitoring so critical operations stay online without interruption.
              </p>
            </div>

            {/* 2x2 Grid of Mini Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-7">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <div className="w-6 h-6 rounded-lg bg-red-50 text-amitel-red flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-amitel-navy">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Button variant="secondary" href="/#solutions">
              <span>Our Services</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
