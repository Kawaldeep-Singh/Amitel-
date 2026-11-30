import React from "react";

export interface ButtonProps {
  variant?: "primary" | "secondary" | "dark";
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export default function Button({
  variant = "primary",
  href,
  onClick,
  children,
  className = "",
  fullWidth = false,
  type = "button",
  disabled = false,
  target,
  rel,
  ariaLabel,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer";

  const variantClasses = {
    primary:
      "bg-amitel-red hover:bg-amitel-red-dark text-white shadow-md shadow-red-500/25 hover:shadow-lg hover:shadow-red-500/35",
    secondary:
      "bg-white hover:bg-slate-50 text-slate-800 hover:text-amitel-red border border-slate-300 hover:border-slate-400 shadow-sm",
    dark: "bg-amitel-navy hover:bg-slate-900 text-white shadow-md",
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${
    fullWidth ? "w-full" : ""
  } ${disabled ? "opacity-60 cursor-not-allowed pointer-events-none" : ""} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={combinedClasses}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

