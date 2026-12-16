"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronDown, GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE_JAXON, FadeUp, TextReveal } from "@/components/MotionPrimitives";

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    PORTFOLIO_DATA.experience[0]?.id ?? null
  );
  const { experience, education } = PORTFOLIO_DATA;

  return (
    <section
      id="experience"
      className="bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered 2-Line Giant Heading (Exact Jaxon WORK EXPERIENCE layout) */}
        <h2 className="jaxon-display mb-14 text-center text-[clamp(2.6rem,6.5vw,5.25rem)] leading-[0.9] text-[#0c0407] sm:mb-16">
          <TextReveal>WORK</TextReveal>
          <TextReveal delay={0.08}>EXPERIENCE</TextReveal>
        </h2>

        {/* Centered Narrow List matching Jaxon's clean experience table */}
        <div className="mx-auto max-w-[820px] divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]">
          {experience.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <FadeUp key={item.id} delay={0.05 * idx} y={14}>
                <div className="py-6 sm:py-7">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold tracking-[-0.02em] text-[#0c0407] sm:text-xl">
                          {item.role}
                        </h3>
                        {item.badge && (
                          <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#e5e5e5] bg-[#f9f9f9] px-2 py-0.5 text-[10px] font-semibold text-[#0c0407]">
                            <Award aria-hidden="true" className="h-3 w-3" />
                            <span>{item.badge}</span>
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-medium text-[#808080]">
                        {item.location}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-4 text-right">
                      <div>
                        <p className="text-sm font-semibold text-[#0c0407]">
                          {item.company}
                        </p>
                        <p className="text-xs text-[#666666]">{item.period}</p>
                      </div>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 text-[#666666] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#0c0407]" : ""
                        }`}
                      />
                    </div>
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
                        <div className="mt-5 grid grid-cols-1 gap-5 rounded-[4px] bg-[#f9f9f9] p-5 sm:grid-cols-2">
                          <div>
                            <p className="mb-2 text-[11px] font-bold tracking-[0.06em] text-[#0c0407] uppercase">
                              Responsibilities
                            </p>
                            <ul className="space-y-1.5 text-sm leading-relaxed text-[#4c4c4c]">
                              {item.responsibilities.map((r, rIdx) => (
                                <li key={rIdx}>• {r}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="mb-2 text-[11px] font-bold tracking-[0.06em] text-[#0c0407] uppercase">
                              Key Highlights
                            </p>
                            <ul className="space-y-1.5 text-sm leading-relaxed text-[#4c4c4c]">
                              {item.contributions.map((c, cIdx) => (
                                <li key={cIdx}>• {c}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}

          {/* Education Block integrated cleanly below Experience */}
          <FadeUp delay={0.18} y={14}>
            <div className="py-7">
              <div className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] text-[#666666] uppercase">
                <GraduationCap aria-hidden="true" className="h-3.5 w-3.5 text-[#0c0407]" />
                <span>Education</span>
              </div>

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-[#0c0407]">
                    {education.degree}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#4c4c4c]">
                    {education.institution}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#666666]">
                    {education.gpaNote}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm font-semibold text-[#0c0407]">
                    {education.period}
                  </p>
                  <p className="text-xs text-[#666666]">{education.location}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-[3px] border border-[#e5e5e5] bg-[#f9f9f9] px-2.5 py-1 text-[11px] font-medium text-[#333333]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
