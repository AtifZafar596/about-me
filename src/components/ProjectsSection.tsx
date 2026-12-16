"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import {
  FadeUp,
  JaxonButton,
  TextReveal,
} from "@/components/MotionPrimitives";
import { ProjectModal } from "@/components/ProjectModal";
import { GitHubIcon } from "@/components/BrandIcons";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      className="bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Bold Uppercase PROJECTS Heading (Exact Jaxon 100px / 89px / -0.08em) */}
        <h2 className="jaxon-display mb-14 text-center text-[clamp(3rem,7.2vw,6.25rem)] leading-[0.89] text-[#0c0407] sm:mb-16">
          <TextReveal>PROJECTS</TextReveal>
        </h2>

        {/* 2-Column Project Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <FadeUp
              key={project.id}
              delay={0.08 * idx}
              y={22}
              className="group flex flex-col"
            >
              {/* Studio Mockup Image Frame */}
              <div
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                aria-label={`View ${project.name} project details`}
                className="relative mb-5 aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#141416] focus-visible:ring-2 focus-visible:ring-[#0c0407] focus-visible:outline-none"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </div>

              {/* Project Title & Description */}
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#0c0407]">
                  {project.name}
                </h3>
                <span className="font-mono text-xs text-[#666666]">
                  {project.year}
                </span>
              </div>

              <p className="mb-4 text-sm leading-[1.6] text-[#666666]">
                {project.summary}
              </p>

              {/* Tech Stack Row */}
              <div className="mb-6 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[3px] border border-[#e5e5e5] bg-[#f9f9f9] px-2.5 py-1 text-[11px] font-medium text-[#333333]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Row: View Project + GitHub + Live Link */}
              <div className="mt-auto flex flex-wrap items-center gap-4">
                <JaxonButton
                  label="View Project"
                  onClick={() => setSelectedProject(project)}
                  variant="outline"
                  icon="external"
                />

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#333333] transition-colors hover:text-[#0c0407]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#333333] transition-colors hover:text-[#0c0407]"
                  >
                    <span>Live</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </FadeUp>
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
