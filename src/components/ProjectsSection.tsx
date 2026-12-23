"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { type MotionValue, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { FadeUp, TextReveal } from "@/components/MotionPrimitives";
import { ProjectModal } from "@/components/ProjectModal";
import { GitHubIcon } from "@/components/BrandIcons";

function StackProjectCard({
  project,
  index,
  total,
  progress,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onInspect: (project: ProjectItem) => void;
}) {
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.016;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  // Stagger sticky top offset so stacked upper card rims remain visible like Novak
  const stickyTopPx = 86 + index * 14;

  return (
    <motion.article
      style={{
        scale,
        top: `${stickyTopPx}px`,
        zIndex: index + 1,
        boxShadow:
          "0 -14px 36px rgba(9, 9, 11, 0.06), 0 10px 28px rgba(9, 9, 11, 0.05)",
      }}
      onClick={() => onInspect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onInspect(project);
        }
      }}
      aria-label={`View ${project.name} case study`}
      className="group sticky flex w-full origin-top cursor-pointer flex-col gap-6 rounded-[12px] border border-[#e4e4e7] bg-white p-4 transition-colors duration-300 hover:border-[#a1a1aa] focus-visible:ring-2 focus-visible:ring-[#0c0407] focus-visible:outline-none sm:p-6 lg:h-[540px] lg:flex-row lg:items-stretch lg:gap-10"
    >
      {/* Left: Large Visual Mockup */}
      <div className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[8px] bg-[#141416] sm:h-[320px] lg:h-full lg:w-[56%]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 640px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        />
      </div>

      {/* Right: Novak Editorial Case Study Body */}
      <div className="flex flex-1 flex-col justify-between py-1 lg:py-3">
        <div>
          {/* Year Pill */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <span className="inline-block rounded-full bg-[#0c0407] px-3.5 py-1 text-xs font-semibold tracking-[-0.01em] text-white">
              {project.year}
            </span>
            <span className="text-xs font-medium text-[#71717a]">
              ({project.index})
            </span>
          </div>

          {/* Project Title (existing Inter bold style) */}
          <h3 className="mb-2.5 text-3xl font-bold tracking-[-0.04em] leading-[1.05] text-[#0c0407] sm:text-4xl lg:text-[2.65rem]">
            {project.name}
          </h3>

          {/* Category Subtitle */}
          <p className="mb-4 text-xs font-semibold tracking-[0.06em] text-[#666666] uppercase">
            {project.category}
          </p>

          {/* Summary */}
          <p className="mb-5 text-sm leading-[1.65] text-[#4c4c4c] sm:text-[15px]">
            {project.summary}
          </p>

          {/* Compact Stack Pills */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="rounded-[3px] border border-[#e4e4e7] bg-[#f4f4f5] px-2.5 py-1 text-[11px] font-medium text-[#333333]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Novak Circular Arrow CTA + GitHub */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e4e7] pt-5 lg:mt-0">
          <span className="inline-flex items-center gap-3.5">
            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#0c0407] text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
              />
              <ArrowUpRight
                aria-hidden="true"
                className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
              />
            </span>
            <span className="text-xs font-bold tracking-[0.06em] text-[#0c0407] uppercase">
              View Case Study
            </span>
          </span>

          <div className="flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-full border border-[#0c0407]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#0c0407] transition-colors hover:border-[#0c0407] hover:bg-[#0c0407] hover:text-white"
              >
                <span>Live Site</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52525b] transition-colors hover:text-[#0c0407]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const stackContainerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ["start start", "end end"],
  });

  const { projects, identity } = PORTFOLIO_DATA;

  return (
    <section
      id="projects"
      className="bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Top Row: Jaxon PROJECTS heading + (→) All Projects */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-6 sm:mb-14">
          <h2 className="jaxon-display text-[clamp(3rem,7.2vw,6.25rem)] leading-[0.89] text-[#0c0407]">
            <TextReveal>PROJECTS</TextReveal>
          </h2>

          <FadeUp delay={0.1} y={12}>
            <a
              href={identity.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0c0407]/30 text-[#0c0407] transition-all duration-300 group-hover:scale-105 group-hover:border-[#0c0407] group-hover:bg-[#0c0407] group-hover:text-white">
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
              <span className="rounded-full bg-[#0c0407] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors duration-200 group-hover:bg-[#221a1d]">
                All Projects
              </span>
            </a>
          </FadeUp>
        </div>

        {/* Shared Sticky Scroll-Stacking Container (direct sticky siblings so each card pins until all stack) */}
        <div
          ref={stackContainerRef}
          className="relative flex flex-col gap-10 pb-8 sm:gap-14 sm:pb-12"
        >
          {projects.map((project, idx) => (
            <StackProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={projects.length}
              progress={scrollYProgress}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
