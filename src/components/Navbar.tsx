"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE_JAXON } from "@/components/MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

export function Navbar() {
  const { identity, navigation } = PORTFOLIO_DATA;
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const hero = document.getElementById("home");
      if (!hero) {
        setPastHero(window.scrollY > 120);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setPastHero(rect.bottom <= 80);
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const iconTileClass = pastHero
    ? "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] border border-[#e5e5e5] bg-white text-[#0c0407] shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0c0407] sm:h-9 sm:w-9 sm:rounded-[8px]"
    : "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] border border-[#f0dd8d]/25 bg-[#f0dd8d]/10 text-[#f0dd8d] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f0dd8d] hover:bg-[#f0dd8d] hover:text-[#5a0c14] sm:h-9 sm:w-9 sm:rounded-[8px]";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-colors duration-300 ${
          pastHero
            ? "border-b border-[#e5e5e5] bg-[#f4f4f5]/90 text-[#0c0407] backdrop-blur-md"
            : "border-b border-[#f0dd8d]/15 bg-[#4a0910]/65 text-[#f0dd8d] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1120px] items-center justify-between gap-2 px-4 sm:h-[68px] sm:gap-4 sm:px-8">
          {/* Left: Jax Orion Avatar + Name & Role */}
          <a href="#home" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span
              className={`relative h-9 w-9 shrink-0 overflow-hidden rounded-full border sm:h-10 sm:w-10 ${
                pastHero ? "border-[#d4d4d8]" : "border-[#f0dd8d]/40"
              }`}
            >
              <Image
                src={identity.portraitImage}
                alt={identity.name}
                fill
                sizes="40px"
                className="object-cover object-[50%_32%] transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block whitespace-nowrap text-sm font-semibold tracking-[-0.02em]">
                {identity.name}
              </span>
              <span
                className={`block whitespace-nowrap text-[11px] sm:text-xs ${
                  pastHero ? "text-[#666666]" : "text-[#f0dd8d]/75"
                }`}
              >
                Full-Stack Developer
              </span>
            </span>
          </a>

          {/* Right: Live Availability Dot + Divider + GitHub / Mail / LinkedIn / Menu Icon Tiles */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <div className="hidden items-center gap-2 sm:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span
                className={`text-xs font-medium ${
                  pastHero ? "text-[#3f3f46]" : "text-[#f0dd8d]/90"
                }`}
              >
                Open for projects
              </span>
            </div>

            <span
              aria-hidden="true"
              className={`hidden h-5 w-px sm:block ${
                pastHero ? "bg-[#d4d4d8]" : "bg-[#f0dd8d]/20"
              }`}
            />

            <div className="flex items-center gap-1.5 sm:gap-2">
              <a
                href={identity.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className={iconTileClass}
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${identity.email}`}
                aria-label="Send email"
                title={identity.email}
                className={iconTileClass}
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
              </a>

              <a
                href={identity.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className={iconTileClass}
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open section navigation"
                aria-expanded={menuOpen}
                title="Sections"
                className={`${iconTileClass} cursor-pointer`}
              >
                <Menu aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Clean Section Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_JAXON }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-white px-6 py-6 text-[#0c0407]"
            role="dialog"
            aria-modal="true"
            aria-label="Section Navigation"
          >
            <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between border-b border-[#e5e5e5] pb-4">
              <span className="text-lg font-bold tracking-[-0.03em] text-[#0c0407]">
                {identity.name}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-[#e5e5e5] text-[#0c0407] transition-colors hover:border-[#0c0407]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <nav
              aria-label="Navigation Sections"
              className="mx-auto my-auto flex w-full max-w-[1120px] flex-col gap-2"
            >
              {[...navigation, { label: "Contact", href: "#contact" }].map(
                (item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.04,
                      ease: EASE_JAXON,
                    }}
                    className="flex items-baseline justify-between border-b border-[#e5e5e5] py-3.5 text-3xl font-bold tracking-[-0.04em] text-[#0c0407] transition-transform duration-200 hover:translate-x-2 sm:text-4xl"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs font-medium text-[#666666]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                )
              )}
            </nav>

            <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-4 border-t border-[#e5e5e5] pt-4 text-sm text-[#666666]">
              <a
                href={`mailto:${identity.email}`}
                className="transition-colors hover:text-[#0c0407]"
              >
                {identity.email}
              </a>
              <a
                href={identity.resumePath}
                download={identity.resumeFilename}
                className="font-semibold text-[#0c0407] underline underline-offset-4"
              >
                Download Resume (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
