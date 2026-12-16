"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { EASE_JAXON } from "@/components/MotionPrimitives";
import { GitHubIcon } from "@/components/BrandIcons";

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0c0407]/60 backdrop-blur-xs sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_JAXON }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[6px] border border-[#e5e5e5] bg-white p-6 text-[#0c0407] shadow-2xl sm:p-8 lg:p-10"
          >
            {/* Header */}
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#e5e5e5] pb-5">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-xs text-[#666666]">
                  <span>[{project.index}]</span>
                  <span>•</span>
                  <span>{project.year}</span>
                  <span>•</span>
                  <span>{project.category}</span>
                </div>
                <h3
                  id={`modal-title-${project.id}`}
                  className="text-3xl font-bold tracking-[-0.04em] text-[#0c0407] sm:text-4xl"
                >
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#e5e5e5] bg-white text-[#0c0407] transition-colors hover:border-[#0c0407]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            {/* Project Mockup Preview */}
            <div className="relative mb-8 aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#141416]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 820px"
                className="object-cover"
              />
            </div>

            {/* Problem & Solution */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-[4px] bg-[#f9f9f9] p-5">
                <h4 className="mb-2 text-xs font-bold tracking-[0.06em] text-[#0c0407] uppercase">
                  Engineering Problem
                </h4>
                <p className="text-sm leading-relaxed text-[#4c4c4c]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-[4px] bg-[#f9f9f9] p-5">
                <h4 className="mb-2 text-xs font-bold tracking-[0.06em] text-[#0c0407] uppercase">
                  System Architecture
                </h4>
                <p className="text-sm leading-relaxed text-[#4c4c4c]">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="mb-8 border-t border-[#e5e5e5] pt-6">
              <h4 className="mb-4 text-xs font-bold tracking-[0.06em] text-[#0c0407] uppercase">
                Implementation Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.architectureHighlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#333333]"
                  >
                    <span className="font-mono text-xs text-[#666666]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack & Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e5e5] pt-6">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[3px] border border-[#e5e5e5] bg-[#f9f9f9] px-2.5 py-1 text-xs font-medium text-[#333333]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#e5e5e5] bg-white px-4 py-2.5 text-xs font-semibold text-[#0c0407] transition-colors hover:border-[#0c0407]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#0c0407] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#221a1d]"
                  >
                    <span>Live Project</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
