"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";

interface StatItem {
  value: string;
  label: string;
  countTarget?: number;
  suffix?: string;
}

const STATS: StatItem[] = [
  {
    value: "[X]+",
    label: "Business Clients",
  },
  {
    value: "[X]%",
    label: "Uptime SLA",
  },
  {
    value: "24/7",
    label: "Support",
    countTarget: 24,
    suffix: "/7",
  },
  {
    value: "[X]+",
    label: "Years of Experience",
  },
];

function AnimatedStatValue({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [animatedCount, setAnimatedCount] = useState<number>(0);

  useEffect(() => {
    if (shouldReduceMotion || !isInView || stat.countTarget === undefined) {
      return;
    }

    const controls = animate(0, stat.countTarget, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate(latest) {
        setAnimatedCount(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [isInView, shouldReduceMotion, stat.countTarget]);

  const display =
    stat.countTarget !== undefined && !shouldReduceMotion
      ? `${animatedCount}${stat.suffix ?? ""}`
      : stat.value;

  return (
    <div
      ref={ref}
      className={`text-3xl sm:text-4xl font-black text-white tracking-tight leading-none transition-opacity duration-500 ${
        isInView || shouldReduceMotion ? "opacity-100" : "opacity-0"
      }`}
    >
      {display}
    </div>
  );
}

export default function AboutStats() {
  return (
    <section id="about-stats" className="bg-amitel-navy py-10 sm:py-12">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col text-left pl-2 sm:pl-4 ${
                idx !== 0 ? "lg:border-l lg:border-white/15" : ""
              }`}
            >
              <AnimatedStatValue stat={stat} />
              <span className="text-xs sm:text-sm text-slate-400 font-medium mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
