import React from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

interface ServiceDarkCtaProps {
  heading: string;
  subtitle: string;
}

export default function ServiceDarkCta({
  heading,
  subtitle,
}: ServiceDarkCtaProps) {
  return (
    <section className="py-16 sm:py-24 bg-amitel-dark text-white relative overflow-hidden border-y border-slate-800">
      {/* Homepage-style Ambient Red Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[280px] bg-amitel-red/15 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-[1.15] mb-4">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" href="#feasibility">
              <span>Get a Free Quote</span>
            </Button>
            <Button
              variant="secondary"
              href="tel:+917678209090"
              className="!bg-white/10 !border-white/30 !text-white hover:!bg-white/20 hover:!text-white"
            >
              <span>Call +91 76782 09090</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
