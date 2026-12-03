import React from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";

export default function AboutCta() {
  return (
    <section
      id="about-cta"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <Container>
        <div className="relative rounded-2xl overflow-hidden bg-amitel-dark py-14 sm:py-20 px-6 sm:px-12 shadow-xl border border-slate-800">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <ImageOrPlaceholder
              src="/images/about/about-cta.jpg"
              alt="Amitel enterprise optical fiber backbone infrastructure"
              fill
              darkFallback
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-amitel-dark/80 z-[1]" />

          {/* Centered Content */}
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-[1.15] mb-4">
              Ready to Upgrade Your Business Internet?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
              Verify optical fiber feasibility at your office address and get a dedicated leased line quote for Delhi NCR.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="primary" href="#feasibility">
                <span>Get Free Feasibility Check</span>
              </Button>
              <Button
                variant="secondary"
                href="tel:+917678209090"
                className="!bg-white/10 !border-white/30 !text-white hover:!bg-white/20 hover:!text-white"
              >
                <span>Call Now</span>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
