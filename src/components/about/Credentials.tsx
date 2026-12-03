import React from "react";
import {
  FileCheck2,
  Award,
  Network,
  Server,
  ShieldCheck,
  Headset,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const CREDENTIALS = [
  {
    title: "ISP License",
    caption: "[LICENSE NO.]",
    icon: FileCheck2,
  },
  {
    title: "ISO",
    caption: "[CERT]",
    icon: Award,
  },
  {
    title: "Upstream Partner",
    caption: "[NAME]",
    icon: Network,
  },
  {
    title: "Network Vendor",
    caption: "[NAME]",
    icon: Server,
  },
  {
    title: "Security Partner",
    caption: "[NAME]",
    icon: ShieldCheck,
  },
  {
    title: "Customer Support Certification",
    caption: "[NAME]",
    icon: Headset,
  },
];

export default function Credentials() {
  return (
    <section
      id="credentials"
      className="py-16 sm:py-24 bg-amitel-bg border-b border-slate-200/80"
    >
      <Container>
        <SectionHeader
          eyebrow="Credentials"
          title="Licensed, Certified and Trusted"
          align="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {CREDENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-slate-200/90 p-5 flex flex-col items-center text-center group transition-all duration-200 hover:border-red-200 hover:shadow-md"
              >
                {/* Grayscale placeholder logo area */}
                <div className="w-14 h-14 rounded-xl bg-slate-100 border border-slate-200/70 text-slate-400 grayscale group-hover:grayscale-0 group-hover:bg-red-50 group-hover:text-amitel-red group-hover:border-red-100 flex items-center justify-center mb-3.5 transition-all duration-200">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xs sm:text-sm font-bold text-amitel-navy leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  {item.caption}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
