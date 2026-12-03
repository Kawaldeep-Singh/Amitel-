import React from "react";
import { Compass, Eye, ShieldCheck, Scale, Headphones, Cpu } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";

const VALUES = [
  {
    title: "Reliability",
    description:
      "Designing redundant fiber rings and SLA-backed networks that businesses can depend on every workday.",
    icon: ShieldCheck,
  },
  {
    title: "Transparency",
    description:
      "Clear bandwidth commitments, straightforward commercials, and honest reporting without hidden throttling.",
    icon: Scale,
  },
  {
    title: "Customer First",
    description:
      "Direct access to local network engineers and dedicated account officers who resolve issues promptly.",
    icon: Headphones,
  },
  {
    title: "Innovation",
    description:
      "Adopting resilient optical routing, managed Wi-Fi, and enterprise edge security tailored for modern offices.",
    icon: Cpu,
  },
];

export default function MissionVision() {
  return (
    <section
      id="mission"
      className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80"
    >
      <Container>
        <SectionHeader
          eyebrow="Our Purpose"
          title="Mission, Vision and Values"
          align="center"
        />

        {/* Row 1: Mission and Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-8 sm:mb-10">
          {/* Mission Card with subtle top image */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden flex flex-col">
            <div className="relative h-40 w-full bg-slate-100">
              <ImageOrPlaceholder
                src="/images/about/about-mission.jpg"
                alt="Amitel optical network planning and deployment"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-amitel-red flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-extrabold text-amitel-navy mb-3">
                Our Mission
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To empower enterprises across Delhi NCR with uninterrupted, dedicated 1:1 internet leased lines and managed network solutions. We aim to pair resilient local fiber infrastructure with accountable 24/7 engineering support so organizations stay connected without compromise.
              </p>
            </div>
          </div>

          {/* Vision Card with gradient top bar */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden flex flex-col">
            <div className="h-3 w-full bg-gradient-to-r from-amitel-red via-amitel-red-dark to-amitel-navy" />
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center">
              <div className="w-11 h-11 rounded-xl bg-slate-100 text-amitel-navy flex items-center justify-center mb-4">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-extrabold text-amitel-navy mb-3">
                Our Vision
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To be the most trusted business connectivity partner in Northern India, known for transparent SLAs, rapid fiber deployment, and long-term customer relationships. We envision every office, campus, and industrial unit powered by predictable enterprise-grade networking.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: 4 Value Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:border-red-200 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-red-50 text-amitel-red flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-amitel-navy mb-2">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
