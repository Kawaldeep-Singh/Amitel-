"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";
import CallbackModal from "@/components/service/CallbackModal";

export interface ServiceHeroProps {
  breadcrumbLabel: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  chips: string[];
  image: string;
  imageAlt: string;
  floatingBadge: string;
  defaultServiceName: string;
}

export default function ServiceHero({
  breadcrumbLabel,
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  subtitle,
  chips,
  image,
  imageAlt,
  floatingBadge,
  defaultServiceName,
}: ServiceHeroProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="relative bg-gradient-to-b from-red-50/60 via-rose-50/30 to-red-100/40 border-b border-red-100/70 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 overflow-hidden">
        <Container>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500">
              <li>
                <Link href="/" className="hover:text-amitel-red transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-400">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li className="text-amitel-navy font-semibold" aria-current="page">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-50 border border-red-200/80 text-amitel-red text-xs font-semibold uppercase tracking-wider mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-amitel-red" />
                <span>{eyebrow}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-amitel-navy leading-[1.14] tracking-tight mb-5">
                {titlePrefix}{" "}
                <span className="text-amitel-red">{titleHighlight}</span>
                {titleSuffix ? ` ${titleSuffix}` : ""}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mb-6">
                {subtitle}
              </p>

              {/* 3 Feature Chips */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                {chips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 shadow-sm text-xs font-bold text-amitel-navy"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amitel-red" />
                    <span>{chip}</span>
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <Button variant="primary" href="#feasibility">
                  <span>Get a Free Quote</span>
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setModalOpen(true)}
                >
                  <span>Request a Call Back</span>
                </Button>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="relative aspect-[4/3] w-full rounded-2xl shadow-xl overflow-hidden bg-slate-100 border border-slate-200/80">
                  <ImageOrPlaceholder
                    src={image}
                    alt={imageAlt}
                    fill
                    priority
                    containerClassName="rounded-2xl"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                {/* Floating Corner Badge */}
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 lg:-left-4 z-10 inline-flex items-center gap-2.5 bg-white px-4 py-3 rounded-xl shadow-lg border border-slate-200/90">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-amitel-navy">
                    {floatingBadge}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CallbackModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={defaultServiceName}
      />
    </>
  );
}
