import React from "react";

export function BrandLogo({ variant = "dark", size = "md", showSubtext = true, className = "" }: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showSubtext?: boolean;
  className?: string;
}) {
  return (
    <div className={`inline-flex flex-col items-start ${variant === "light" ? "text-[#F7F4EF]" : "text-[#1C1817]"} ${className}`}>
      <span className={`font-serif leading-none tracking-[-0.06em] ${size === "lg" ? "text-5xl" : size === "sm" ? "text-3xl" : "text-4xl"}`}>Atelier<span className="text-[#A4666E]">.</span></span>
      {showSubtext && <span className="mt-1 text-[9px] tracking-[0.25em] uppercase">Alta costura</span>}
    </div>
  );
}
