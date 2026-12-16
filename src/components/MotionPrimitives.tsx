"use client";

import React, { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const EASE_JAXON = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Masked editorial reveal that attaches IntersectionObserver to the static outer
 * wrapper (never the translated inner node) with a rAF visibility fallback.
 */
export function TextReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(containerRef, {
    once: true,
    amount: 0,
    margin: "120px 0px 120px 0px",
  });
  const [fallbackVisible, setFallbackVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || inView || fallbackVisible) return;

    let rafId = 0;
    const check = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120) {
        setFallbackVisible(true);
      }
    };

    rafId = window.requestAnimationFrame(check);
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", check);
    };
  }, [immediate, inView, fallbackVisible]);

  const isShown = immediate || inView || fallbackVisible;

  if (immediate) {
    return (
      <span className={`block overflow-hidden py-[0.06em] ${className}`}>
        <motion.span
          className="block"
          initial={{ y: "100%", opacity: 0.01 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.75, delay, ease: EASE_JAXON }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span
      ref={containerRef}
      className={`block overflow-hidden py-[0.06em] ${className}`}
    >
      <motion.span
        className="block"
        initial={{ y: "100%", opacity: 0.01 }}
        animate={isShown ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0.01 }}
        transition={{ duration: 0.7, delay, ease: EASE_JAXON }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 20,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0,
    margin: "120px 0px 120px 0px",
  });
  const [fallbackVisible, setFallbackVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || inView || fallbackVisible) return;

    let rafId = 0;
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120) {
        setFallbackVisible(true);
      }
    };

    rafId = window.requestAnimationFrame(check);
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", check);
    };
  }, [immediate, inView, fallbackVisible]);

  const isShown = immediate || inView || fallbackVisible;

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay, ease: EASE_JAXON }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.65, delay, ease: EASE_JAXON }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Dual-arrow swap CTA button matching Jaxon's Arrow 01 / Arrow 02 hover transition.
 */
export function JaxonButton({
  label,
  href,
  onClick,
  variant = "solid",
  icon = "arrow",
  download,
  target,
  rel,
  className = "",
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline";
  icon?: "arrow" | "external";
  download?: string;
  target?: string;
  rel?: string;
  className?: string;
}) {
  const IconComp = icon === "external" ? ArrowUpRight : ArrowRight;

  const styles =
    variant === "solid"
      ? "group inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#0c0407] px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#221a1d]"
      : "group inline-flex items-center justify-center gap-2.5 rounded-[4px] border border-[#e5e5e5] bg-white px-5 py-2.5 text-sm font-medium text-[#0c0407] transition-colors duration-200 hover:border-[#0c0407]";

  const inner = (
    <>
      <span>{label}</span>
      <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
        <IconComp
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:opacity-0"
        />
        <IconComp
          aria-hidden="true"
          className="absolute h-3.5 w-3.5 -translate-x-5 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100"
        />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`${styles} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${styles} cursor-pointer ${className}`}
    >
      {inner}
    </button>
  );
}
