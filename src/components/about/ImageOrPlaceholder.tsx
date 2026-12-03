"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface ImageOrPlaceholderProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  initials?: string;
  darkFallback?: boolean;
  sizes?: string;
}

export default function ImageOrPlaceholder({
  src,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  className = "",
  containerClassName = "",
  initials,
  darkFallback = false,
  sizes,
}: ImageOrPlaceholderProps) {
  const [hasError, setHasError] = useState(false);

  const fileName = src.split("/").pop() || src;

  if (hasError) {
    if (darkFallback) {
      return (
        <div
          className={`w-full h-full bg-gradient-to-br from-slate-800 via-amitel-dark to-slate-900 flex items-end justify-end p-4 ${containerClassName}`.trim()}
          aria-label={alt}
        >
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-[11px] text-slate-300 font-mono">
            <ImageIcon className="w-3.5 h-3.5 text-slate-400" />
            <span>{fileName}</span>
          </div>
        </div>
      );
    }

    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-4 text-center select-none ${containerClassName}`.trim()}
        aria-label={alt}
      >
        {initials ? (
          <div className="w-16 h-16 rounded-xl bg-white/80 border border-slate-300/70 shadow-sm flex items-center justify-center text-amitel-navy font-extrabold text-xl mb-2">
            {initials}
          </div>
        ) : (
          <div className="w-12 h-12 rounded-xl bg-white/80 border border-slate-300/70 shadow-sm flex items-center justify-center text-slate-500 mb-2">
            <ImageIcon className="w-6 h-6" />
          </div>
        )}
        <span className="text-[11px] font-medium text-slate-500 font-mono break-all">
          {fileName}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      fill={fill}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={`object-cover ${className}`.trim()}
      onError={() => setHasError(true)}
    />
  );
}
