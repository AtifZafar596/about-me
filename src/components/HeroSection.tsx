"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE_JAXON, FadeUp } from "@/components/MotionPrimitives";

interface DeckCardConfig {
  id: string;
  title: string;
  image: string;
  alt: string;
  href: string;
  baseRotate: number;
  leftDesktop: number;
  topDesktop: number;
  leftMobile: number;
  topMobile: number;
  originX: number;
  baseZ: number;
  delay: number;
}

const DECK_POSITIONS: Omit<DeckCardConfig, "id" | "title" | "image" | "alt" | "href">[] = [
  {
    baseRotate: -14,
    leftDesktop: 28,
    topDesktop: 82,
    leftMobile: 6,
    topMobile: 68,
    originX: 190,
    baseZ: 1,
    delay: 0.28,
  },
  {
    baseRotate: -7,
    leftDesktop: 112,
    topDesktop: 36,
    leftMobile: 58,
    topMobile: 36,
    originX: 95,
    baseZ: 2,
    delay: 0.22,
  },
  {
    baseRotate: 0,
    leftDesktop: 195,
    topDesktop: 16,
    leftMobile: 112,
    topMobile: 20,
    originX: 0,
    baseZ: 5,
    delay: 0.16,
  },
  {
    baseRotate: 7,
    leftDesktop: 278,
    topDesktop: 36,
    leftMobile: 166,
    topMobile: 36,
    originX: -95,
    baseZ: 3,
    delay: 0.22,
  },
  {
    baseRotate: 14,
    leftDesktop: 362,
    topDesktop: 82,
    leftMobile: 218,
    topMobile: 68,
    originX: -190,
    baseZ: 1,
    delay: 0.28,
  },
];

export function HeroSection() {
  const { identity, deckCards } = PORTFOLIO_DATA;
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [deckHovered, setDeckHovered] = useState(false);

  const cards: DeckCardConfig[] = deckCards.map((card, i) => ({
    ...card,
    ...DECK_POSITIONS[i],
  }));

  return (
    <section
      id="home"
      className="novak-silk-bg relative overflow-hidden pt-24 pb-14 text-[#f2efe4] sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle animated silk sheen layer */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35 mix-blend-screen"
        viewBox="0 0 1440 820"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="silkWave1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f2efe4" stopOpacity="0" />
            <stop offset="48%" stopColor="#f2efe4" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f2efe4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-80,260 C280,140 520,380 860,220 C1140,90 1320,240 1520,130"
          fill="none"
          stroke="url(#silkWave1)"
          strokeWidth="64"
        />
        <path
          d="M-100,610 C220,470 560,720 940,560 C1220,440 1360,590 1540,480"
          fill="none"
          stroke="url(#silkWave1)"
          strokeWidth="52"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Jaxon-style Greeting directly above SOFTWARE ENGINEER */}
        <FadeUp
          immediate
          delay={0.05}
          y={10}
          className="mb-6 text-center sm:mb-8"
        >
          <p className="text-lg font-medium tracking-[-0.02em] text-[#f2efe4] sm:text-xl">
            {identity.greeting}
          </p>
        </FadeUp>

        {/* Giant Centered Novak Wordmark */}
        <div className="mb-4 overflow-hidden text-center sm:mb-6">
          <motion.h1
            initial={{ y: "100%", opacity: 0.01 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.08, ease: EASE_JAXON }}
            className="novak-wordmark text-[clamp(2.85rem,10.2vw,8.75rem)] leading-[0.86] text-[#f2efe4]"
          >
            {identity.heroWordmark}
          </motion.h1>
        </div>

        {/* Novak 3-Column Hero Row: Left Intro | Center 5-Card Photo Deck | Right CTA */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-4">
          {/* Left Column: Intro + Socials */}
          <FadeUp
            immediate
            delay={0.28}
            y={22}
            className="order-2 space-y-4 lg:order-1 lg:col-span-3 lg:pb-4"
          >
            <p className="novak-wordmark text-xl font-bold tracking-wide text-[#f2efe4]">
              {identity.leftHeading}
            </p>
            <p className="max-w-[270px] text-xs leading-relaxed tracking-[0.06em] text-[#f2efe4]/75 uppercase sm:text-[13px]">
              {identity.heroBio}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs font-medium tracking-[0.14em] text-[#f2efe4] uppercase">
              <a
                href={identity.github}
                target="_blank"
                rel="noreferrer"
                className="transition-opacity hover:opacity-65"
              >
                GitHub
              </a>
              <span className="text-[#f2efe4]/30">/</span>
              <a
                href={identity.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition-opacity hover:opacity-65"
              >
                LinkedIn
              </a>
              <span className="text-[#f2efe4]/30">/</span>
              <a
                href={identity.resumePath}
                download={identity.resumeFilename}
                className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-65"
              >
                <span>Resume</span>
                <Download aria-hidden="true" className="h-3 w-3" />
              </a>
            </div>
          </FadeUp>

          {/* Center Column: Interactive Novak Photo Deck */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-6">
            <div
              onMouseEnter={() => setDeckHovered(true)}
              onMouseLeave={() => {
                setDeckHovered(false);
                setHoveredCardId(null);
              }}
              className="relative h-[250px] w-[340px] sm:h-[360px] sm:w-[580px]"
            >
              {/* Floating Tilted SELECTED WORK Tag (exact Novak Deck Tag) */}
              <motion.a
                href="#projects"
                initial={{ opacity: 0, y: -16, scale: 0.75, rotate: -3 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: -3 }}
                transition={{ duration: 0.6, delay: 0.42, ease: EASE_JAXON }}
                whileHover={{ scale: 1.06, rotate: 0 }}
                className="absolute -top-3 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#f2efe4] px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#0b0b0e] uppercase shadow-lg sm:-top-4"
              >
                <Sparkles aria-hidden="true" className="h-3 w-3" />
                <span>Selected Work</span>
              </motion.a>

              {/* Desktop 5-Card Fanned Stack (sm and up) */}
              <div className="hidden sm:block">
                {cards.map((card, idx) => {
                  const isThisHovered = hoveredCardId === card.id;
                  const spreadShift = deckHovered
                    ? (idx - 2) * 8
                    : 0;
                  const spreadRotate = deckHovered
                    ? card.baseRotate + (idx - 2) * 1.4
                    : card.baseRotate;

                  return (
                    <motion.a
                      key={card.id}
                      href={card.href}
                      aria-label={card.title}
                      onMouseEnter={() => setHoveredCardId(card.id)}
                      onMouseLeave={() => setHoveredCardId(null)}
                      initial={{
                        opacity: 0,
                        x: card.originX,
                        y: 200,
                        scale: 0.7,
                        rotate: 0,
                      }}
                      animate={{
                        opacity: 1,
                        x: spreadShift,
                        y: isThisHovered ? -22 : 0,
                        scale: isThisHovered ? 1.06 : 1,
                        rotate: isThisHovered ? card.baseRotate * 0.3 : spreadRotate,
                      }}
                      transition={{
                        opacity: { duration: 0.55, delay: card.delay, ease: EASE_JAXON },
                        x: { type: "spring", stiffness: 260, damping: 24 },
                        y: { type: "spring", stiffness: 290, damping: 22 },
                        scale: { type: "spring", stiffness: 290, damping: 22 },
                        rotate: { type: "spring", stiffness: 260, damping: 22 },
                      }}
                      style={{
                        left: `${card.leftDesktop}px`,
                        top: `${card.topDesktop}px`,
                        zIndex: isThisHovered ? 40 : card.baseZ,
                        boxShadow: isThisHovered
                          ? "0 30px 60px rgba(0, 0, 0, 0.68), 0 10px 20px rgba(0, 0, 0, 0.45)"
                          : "0 22px 44px rgba(0, 0, 0, 0.5), 0 6px 12px rgba(0, 0, 0, 0.35)",
                      }}
                      className="group absolute block h-[258px] w-[188px] cursor-pointer overflow-hidden rounded-[10px] border-[4px] border-[#f2efe4] bg-[#141418]"
                    >
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        priority={idx === 2}
                        sizes="190px"
                        className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3 py-2.5 font-mono text-[10px] tracking-[0.12em] text-[#f2efe4] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {card.title}
                      </span>
                    </motion.a>
                  );
                })}
              </div>

              {/* Mobile 5-Card Fanned Stack (below sm) */}
              <div className="block sm:hidden">
                {cards.map((card, idx) => (
                  <motion.a
                    key={`${card.id}-mobile`}
                    href={card.href}
                    aria-label={card.title}
                    initial={{
                      opacity: 0,
                      x: card.originX * 0.55,
                      y: 120,
                      scale: 0.72,
                      rotate: 0,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      scale: 1,
                      rotate: card.baseRotate,
                    }}
                    whileTap={{ y: -10, scale: 1.04 }}
                    transition={{
                      duration: 0.75,
                      delay: card.delay,
                      ease: EASE_JAXON,
                    }}
                    style={{
                      left: `${card.leftMobile}px`,
                      top: `${card.topMobile}px`,
                      zIndex: card.baseZ,
                      boxShadow: "0 16px 30px rgba(0, 0, 0, 0.45)",
                    }}
                    className="absolute block h-[160px] w-[116px] overflow-hidden rounded-[8px] border-[3px] border-[#f2efe4] bg-[#141418]"
                  >
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      priority={idx === 2}
                      sizes="116px"
                      className="object-cover object-center"
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Statement + Novak Circular Arrow + Pill CTA + Metric */}
          <FadeUp
            immediate
            delay={0.32}
            y={22}
            className="order-3 flex flex-col items-start space-y-5 lg:col-span-3 lg:items-end lg:pb-4 lg:text-right"
          >
            <p className="max-w-[260px] text-xs leading-relaxed tracking-[0.06em] text-[#f2efe4]/75 uppercase sm:text-[13px]">
              {identity.heroRightStatement}
            </p>

            {/* Novak Signature Circular Arrow + Pill Button */}
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f2efe4]/55 text-[#f2efe4] transition-all duration-300 group-hover:scale-105 group-hover:border-[#f2efe4] group-hover:bg-[#f2efe4] group-hover:text-[#0b0b0e]">
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="rounded-full bg-[#f2efe4] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-[#0b0b0e] uppercase transition-colors duration-200 group-hover:bg-white">
                  Explore My Work
                </span>
              </a>
            </div>

            <div className="flex items-baseline gap-2.5 pt-1">
              <span className="novak-wordmark text-2xl font-bold text-[#f2efe4]">
                FULL-STACK
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#f2efe4]/65 uppercase">
                End-to-End Systems
              </span>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
