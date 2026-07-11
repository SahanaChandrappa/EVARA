import React from "react";

export const Marquee = ({ items, reverse = false, variant = "solid", className = "" }) => {
  const row = [...items, ...items];
  return (
    <div
      className={`marquee-band ${variant === "solid" ? "marquee-solid" : "marquee-ghost"} ${className}`}
      data-testid={`marquee-${variant}`}
    >
      <div className={`marquee-track ${reverse ? "reverse" : ""} py-3 md:py-4`}>
        {row.map((it, i) => (
          <span key={i} className="inline-flex items-center">
            <span
              className="font-serif text-lg md:text-2xl uppercase tracking-tight px-6 md:px-8"
              style={{ fontVariationSettings: "'wght' 800, 'wdth' 118" }}
            >
              {it}
            </span>
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                variant === "solid" ? "bg-[#05130D]/50" : "bg-[var(--evara-primary)]/60"
              }`}
            />
          </span>
        ))}
      </div>
    </div>
  );
};
