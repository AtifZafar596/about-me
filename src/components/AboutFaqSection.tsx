"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE_JAXON, FadeUp, TextReveal } from "@/components/MotionPrimitives";

export function AboutFaqSection() {
  const { aboutFaq } = PORTFOLIO_DATA;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="about" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Exact Jaxon FAQ 2-Column Geometry adapted for About & Engineering Approach */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="jaxon-display mb-5 text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.92] text-[#0c0407]">
              <TextReveal>ABOUT</TextReveal>
            </h2>
            <FadeUp delay={0.1} y={14}>
              <p className="max-w-md text-base leading-[1.7] text-[#333333]">
                {aboutFaq.intro}
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]">
              {aboutFaq.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-base font-semibold tracking-[-0.02em] text-[#0c0407] sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center text-[#0c0407]"
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? "rotate-45" : ""
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE_JAXON }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-8 text-sm leading-[1.7] text-[#666666]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
