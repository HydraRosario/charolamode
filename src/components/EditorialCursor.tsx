"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 320, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 320, mass: 0.5 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFinePointer || reduced) return;

    const initTimer = setTimeout(() => setEnabled(true), 0);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      setLabel(target?.getAttribute("data-cursor") || null);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="fixed top-0 left-0 z-[90] pointer-events-none hidden lg:flex items-center justify-center"
    >
      <motion.div
        animate={{
          width: label ? "auto" : 10,
          height: label ? 32 : 10,
          paddingLeft: label ? 14 : 0,
          paddingRight: label ? 14 : 0,
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={`rounded-full flex items-center justify-center backdrop-blur-md transition-colors ${
          label
            ? "bg-[#1C1817]/90 text-[#F7F4EF] border border-[#9B7E52]/50 shadow-lg"
            : "bg-[#8C6D46]/65 border border-[#F7F4EF]/50"
        }`}
      >
        {label && (
          <span className="text-[9px] uppercase tracking-[0.24em] whitespace-nowrap font-sans">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
