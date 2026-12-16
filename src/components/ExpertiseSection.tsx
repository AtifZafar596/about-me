"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { FadeUp, TextReveal } from "@/components/MotionPrimitives";

export function ExpertiseSection() {
  return (
    <section
      id="services"
      className="bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Bold Heading (matches Jaxon SERVICES) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 className="jaxon-display text-[clamp(2.6rem,6vw,4.75rem)] leading-[0.94] text-[#0c0407]">
              <TextReveal>EXPERTISE</TextReveal>
            </h2>
            <FadeUp delay={0.1} y={14}>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#666666]">
                Full-stack software engineering organized across every layer of
                the system.
              </p>
            </FadeUp>
          </div>

          {/* Right Stacked [01]–[04] Rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#e5e5e5] border-t border-b border-[#e5e5e5]">
              {PORTFOLIO_DATA.expertise.map((category, idx) => (
                <FadeUp
                  key={category.index}
                  delay={0.05 * idx}
                  y={16}
                  className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-12 sm:gap-6 sm:py-10"
                >
                  <div className="sm:col-span-5">
                    <span className="mb-1.5 block font-mono text-xs font-medium text-[#666666]">
                      {category.index}
                    </span>
                    <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#0c0407]">
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-3 sm:col-span-7">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#0c0407]">
                      {category.tags.map((tag, tIdx) => (
                        <React.Fragment key={tag}>
                          <span>{tag}</span>
                          {tIdx < category.tags.length - 1 && (
                            <span aria-hidden="true" className="text-[#999999]">
                              •
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <p className="text-sm leading-[1.65] text-[#666666]">
                      {category.summary}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
