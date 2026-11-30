import React from "react";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  dark?: boolean;
  id?: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
  id,
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  const defaultWrapperClass = isCenter
    ? "text-center mb-12 sm:mb-16"
    : "text-left mb-12 sm:mb-16";

  const wrapperClass = className
    ? `${isCenter ? "text-center" : "text-left"} ${className}`
    : defaultWrapperClass;

  return (
    <div className={wrapperClass} id={id}>
      {eyebrow && (
        <div>
          {dark ? (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 text-red-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span>{eyebrow}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-amitel-red text-xs font-semibold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amitel-red" />
              <span>{eyebrow}</span>
            </div>
          )}
        </div>
      )}

      <h2
        className={`text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] ${
          dark ? "text-white" : "text-amitel-navy"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed max-w-2xl ${
            isCenter ? "mx-auto" : ""
          } ${dark ? "text-slate-400" : "text-slate-600"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

