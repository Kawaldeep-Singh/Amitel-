import React from "react";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export default function Container({
  children,
  className = "",
  ...props
}: ContainerProps) {
  // Strip out any accidental 'w-full' passed in className so 90% container width cannot be overridden
  const cleanClassName = className.replace(/\bw-full\b/g, "").trim();

  return (
    <div
      className={`w-[90%] max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 ${cleanClassName}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

