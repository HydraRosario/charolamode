import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showSubtext?: boolean;
  className?: string;
}

/** Monograma CH recuperado del diseño anterior. */
export function BrandLogo({
  variant = "dark",
  size = "md",
  showSubtext = true,
  className = "",
}: BrandLogoProps) {
  const sizes = {
    sm: "brand-mark-sm",
    md: "brand-mark-md",
    lg: "brand-mark-lg",
  };
  return (
    <span className={`brand-lockup ${variant === "light" ? "brand-light" : "brand-dark"} ${className}`}>
      <span className={`brand-mark ${sizes[size]}`} aria-hidden="true">CH</span>
      {showSubtext && <span className="brand-name">CHAROLAMODE</span>}
    </span>
  );
}
