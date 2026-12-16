"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { FadeUp, TextReveal } from "@/components/MotionPrimitives";

export function PhilosophySection() {
  const { philosophy } = PORTFOLIO_DATA;

  return (
    <section
      id="philosophy"
      className="bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Exact Jaxon SOME NUMBERS 2-Column Geometry */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="jaxon-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.92] text-[#0c0407]">
              <TextReveal>{philosophy.headingLine1}</TextReveal>
              <TextReveal delay={0.08}>{philosophy.headingLine2}</TextReveal>
            </h2>
            <FadeUp delay={0.14} y={14}>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#666666]">
                How I think about engineering reliable, scalable software for
                real-world teams.
              </p>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {philosophy.items.map((item, idx) => (
              <FadeUp
                key={item.number}
                delay={0.06 * idx}
                y={16}
                className="border-t border-[#e5e5e5] pt-5"
              >
                <div className="mb-2 text-4xl font-bold tracking-[-0.04em] text-[#0c0407] sm:text-5xl">
                  {item.number}
                </div>
                <h3 className="mb-1.5 text-base font-bold tracking-[-0.02em] text-[#0c0407]">
                  {item.label}
                </h3>
                <p className="text-sm leading-[1.6] text-[#666666]">
                  {item.detail}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
