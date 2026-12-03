import React from "react";
import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageOrPlaceholder from "@/components/about/ImageOrPlaceholder";
import type { ChecklistItem } from "@/data/ill";

interface ChecklistWithImageProps {
  eyebrow: string;
  title: string;
  items: ChecklistItem[];
  image: string;
  imageAlt: string;
}

export default function ChecklistWithImage({
  eyebrow,
  title,
  items,
  image,
  imageAlt,
}: ChecklistWithImageProps) {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Checklist */}
          <div className="lg:col-span-7">
            <SectionHeader
              align="left"
              eyebrow={eyebrow}
              title={title}
              className="mb-8"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {items.map((item) => {
                const labelWithoutFree = item.hasFreeBadge
                  ? item.text.replace(/^FREE\s+/i, "")
                  : item.text;

                return (
                  <div
                    key={item.text}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80"
                  >
                    <span className="w-5 h-5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={2.8} />
                    </span>
                    <div className="text-xs sm:text-sm font-medium text-slate-800 leading-snug">
                      {item.hasFreeBadge && (
                        <span className="inline-block mr-1.5 px-2 py-0.5 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold uppercase tracking-wider align-middle">
                          FREE
                        </span>
                      )}
                      <span>{labelWithoutFree}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-100">
              <ImageOrPlaceholder
                src={image}
                alt={imageAlt}
                fill
                containerClassName="rounded-2xl"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
