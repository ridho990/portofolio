"use client";

import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  type HTMLMotionProps,
} from "framer-motion";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SlidingPillTrackProps extends HTMLAttributes<HTMLDivElement> {
  activeKey: string | number;
  layoutKey: string;
  pillClassName?: string;
  children: ReactNode;
}

/**
 * Horizontal-only sliding pill container driven by MotionValues and offsetLeft/offsetWidth.
 * Targets the child marked with `data-pill-active="true"`, avoiding Framer Motion layoutId
 * document-space projection so scroll-anchoring shifts during locale changes never jump vertically.
 */
export function SlidingPillTrack({
  activeKey,
  layoutKey,
  pillClassName = "bg-accent shadow-xs",
  className = "",
  children,
  ...rest
}: SlidingPillTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasMeasuredRef = useRef(false);
  const x = useMotionValue(0);
  const width = useMotionValue(0);
  const opacity = useMotionValue(0);

  useLayoutEffect(() => {
    const sync = (instant = false) => {
      const containerEl = containerRef.current;
      const activeEl = containerEl?.querySelector<HTMLElement>(
        '[data-pill-active="true"]'
      );
      if (!activeEl) {
        hasMeasuredRef.current = false;
        opacity.set(0);
        return;
      }

      const nextX = activeEl.offsetLeft;
      const nextWidth = activeEl.offsetWidth;
      if (nextWidth === 0) return;

      if (!hasMeasuredRef.current || instant) {
        x.set(nextX);
        width.set(nextWidth);
        opacity.set(1);
        hasMeasuredRef.current = true;
        return;
      }

      animate(x, nextX, SPRING_SNAPPY);
      animate(width, nextWidth, SPRING_SNAPPY);
      opacity.set(1);
    };

    sync();

    const containerEl = containerRef.current;
    if (!containerEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      sync(true);
    });
    ro.observe(containerEl);
    return () => ro.disconnect();
  }, [activeKey, layoutKey, x, width, opacity]);

  return (
    <div ref={containerRef} className={`relative ${className}`} {...rest}>
      <motion.span
        aria-hidden="true"
        style={{ x, width, opacity }}
        className={`pointer-events-none absolute top-0 bottom-0 left-0 z-0 rounded-full ${pillClassName}`}
      />
      {children}
    </div>
  );
}
