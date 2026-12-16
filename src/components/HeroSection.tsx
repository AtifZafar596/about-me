"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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
  const prefersReducedMotion = useReducedMotion();

  const cards: DeckCardConfig[] = deckCards.map((card, i) => ({
    ...card,
    ...DECK_POSITIONS[i],
  }));

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#e8eaef] pt-24 pb-16 text-[#0c0407] sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-24"
    >
      {/* Architectural mist-slate daylight & subtle blueprint grid backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Soft studio daylight gradients */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 22% 18%, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0) 65%), radial-gradient(ellipse 70% 55% at 82% 28%, rgba(203, 207, 218, 0.72) 0%, rgba(203, 207, 218, 0) 68%), radial-gradient(ellipse 65% 55% at 50% 58%, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0) 70%), linear-gradient(180deg, #e7e9ee 0%, #eff0f4 55%, #ffffff 100%)",
          }}
        />
        {/* Masked hairline architectural grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundSize: "64px 64px",
            backgroundImage:
              "linear-gradient(to right, rgba(12, 4, 7, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(12, 4, 7, 0.045) 1px, transparent 1px)",
            maskImage:
              "radial-gradient(ellipse 85% 78% at 50% 42%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 78% at 50% 42%, black 35%, transparent 100%)",
          }}
        />
        {/* Diagonal natural studio light shaft */}
        <div
          className="absolute -top-24 left-1/4 h-[140%] w-[38%] -rotate-12 opacity-60 blur-3xl"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)",
          }}
        />
        {/* Fine matte plaster grain */}
        <div
          className="absolute inset-0 opacity-30 mix-blend-multiply"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Jaxon-style Greeting directly above SOFTWARE ENGINEER */}
        <FadeUp
          immediate
          delay={0.05}
          y={10}
          className="mb-5 text-center sm:mb-7"
        >
          <p className="text-lg font-medium tracking-[-0.02em] text-[#0c0407] sm:text-xl">
            {identity.greeting}
          </p>
        </FadeUp>

        {/* Giant Centered Novak Wordmark */}
        <div className="mb-4 overflow-hidden text-center sm:mb-6">
          <motion.h1
            initial={{ y: "100%", opacity: 0.01 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.08, ease: EASE_JAXON }}
            className="novak-wordmark text-[clamp(2.85rem,10.2vw,8.75rem)] leading-[0.86] text-[#0c0407]"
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
            <p className="novak-wordmark text-xl font-bold tracking-wide text-[#0c0407]">
              {identity.leftHeading}
            </p>
            <p className="max-w-[270px] text-xs leading-relaxed tracking-[0.05em] text-[#333333] uppercase sm:text-[13px]">
              {identity.heroBio}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#0c0407] uppercase">
              <a
                href={identity.github}
                target="_blank"
                rel="noreferrer"
                className="transition-opacity hover:opacity-60"
              >
                GitHub
              </a>
              <span className="text-[#0c0407]/25">/</span>
              <a
                href={identity.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition-opacity hover:opacity-60"
              >
                LinkedIn
              </a>
              <span className="text-[#0c0407]/25">/</span>
              <a
                href={identity.resumePath}
                download={identity.resumeFilename}
                className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-60"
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
              {/* Floating Water-Wave Tilting SELECTED WORK Chip */}
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.75 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.42, ease: EASE_JAXON }}
                className="absolute -top-3 left-1/2 z-30 -translate-x-1/2 sm:-top-4"
              >
                <motion.a
                  href="#projects"
                  animate={
                    prefersReducedMotion
                      ? { y: 0, rotate: -3 }
                      : {
                          y: [0, -4, 0, 3, 0],
                          rotate: [-4.4, -1.0, -4.4],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.2 }
                      : {
                          duration: 4.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                  whileHover={{ scale: 1.08, rotate: 0 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0c0407] px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-white uppercase shadow-md"
                >
                  <Sparkles aria-hidden="true" className="h-3 w-3" />
                  <span>Selected Work</span>
                </motion.a>
              </motion.div>

              {/* Desktop 5-Card Fanned Stack (sm and up) */}
              <div className="hidden sm:block">
                {cards.map((card, idx) => {
                  const isThisHovered = hoveredCardId === card.id;
                  const spreadShift = deckHovered ? (idx - 2) * 8 : 0;
                  const spreadRotate = deckHovered
                    ? card.baseRotate + (idx - 2) * 1.4
                    : card.baseRotate;

                  return (
                    <motion.div
                      key={card.id}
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
                        rotate: isThisHovered ? card.baseRotate * 0.25 : spreadRotate,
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
                      }}
                      className="absolute h-[258px] w-[188px]"
                    >
                      <motion.a
                        href={card.href}
                        aria-label={card.title}
                        animate={
                          prefersReducedMotion || isThisHovered
                            ? { y: 0, rotate: 0 }
                            : {
                                y: [0, -5, 0, 4, 0],
                                rotate: [-1.5, 1.5, -1.5],
                              }
                        }
                        transition={
                          prefersReducedMotion || isThisHovered
                            ? { duration: 0.25, ease: EASE_JAXON }
                            : {
                                duration: 5.2,
                                delay: idx * 0.45,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }
                        }
                        style={{
                          boxShadow: isThisHovered
                            ? "0 28px 54px rgba(12, 4, 7, 0.28), 0 10px 20px rgba(12, 4, 7, 0.14)"
                            : "0 18px 36px rgba(12, 4, 7, 0.18), 0 6px 12px rgba(12, 4, 7, 0.1)",
                        }}
                        className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-[10px] border-[4px] border-white bg-[#141418]"
                      >
                        <Image
                          src={card.image}
                          alt={card.alt}
                          fill
                          priority={idx === 2}
                          sizes="190px"
                          className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                        <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-3 py-2.5 font-mono text-[10px] tracking-[0.12em] text-white uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          {card.title}
                        </span>
                      </motion.a>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile 5-Card Fanned Stack (below sm) */}
              <div className="block sm:hidden">
                {cards.map((card, idx) => (
                  <motion.div
                    key={`${card.id}-mobile`}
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
                    transition={{
                      duration: 0.75,
                      delay: card.delay,
                      ease: EASE_JAXON,
                    }}
                    style={{
                      left: `${card.leftMobile}px`,
                      top: `${card.topMobile}px`,
                      zIndex: card.baseZ,
                    }}
                    className="absolute h-[160px] w-[116px]"
                  >
                    <motion.a
                      href={card.href}
                      aria-label={card.title}
                      animate={
                        prefersReducedMotion
                          ? { y: 0, rotate: 0 }
                          : {
                              y: [0, -4, 0, 3, 0],
                              rotate: [-1.4, 1.4, -1.4],
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.2 }
                          : {
                              duration: 5.0,
                              delay: idx * 0.4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                      }
                      whileTap={{ y: -10, scale: 1.04 }}
                      style={{
                        boxShadow: "0 14px 28px rgba(12, 4, 7, 0.18)",
                      }}
                      className="relative block h-full w-full overflow-hidden rounded-[8px] border-[3px] border-white bg-[#141418]"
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
                  </motion.div>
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
            <p className="max-w-[260px] text-xs leading-relaxed tracking-[0.05em] text-[#333333] uppercase sm:text-[13px]">
              {identity.heroRightStatement}
            </p>

            {/* Novak Signature Circular Arrow + Pill Button */}
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0c0407]/35 text-[#0c0407] transition-all duration-300 group-hover:scale-105 group-hover:border-[#0c0407] group-hover:bg-[#0c0407] group-hover:text-white">
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="rounded-full bg-[#0c0407] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors duration-200 group-hover:bg-[#221a1d]">
                  Explore My Work
                </span>
              </a>
            </div>

            <div className="flex items-baseline gap-2.5 pt-1">
              <span className="novak-wordmark text-2xl font-bold text-[#0c0407]">
                FULL-STACK
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#555555] uppercase">
                End-to-End Systems
              </span>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
