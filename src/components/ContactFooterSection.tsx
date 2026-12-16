"use client";

import React, { useState } from "react";
import { Check, Copy, Download, MapPin, Phone } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  FadeUp,
  JaxonButton,
  TextReveal,
} from "@/components/MotionPrimitives";

export function ContactFooterSection() {
  const { identity, navigation, projects } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#e5e5e5] bg-[#f9f9f9] pt-20 pb-10 sm:pt-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Top Split matching Jaxon's HAVE ANY PROJECT IDEA? CONTACT ME */}
        <div className="grid grid-cols-1 gap-14 pb-16 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <h2 className="jaxon-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.96] text-[#0c0407]">
              <TextReveal>HAVE ANY PROJECT</TextReveal>
              <TextReveal delay={0.07}>IDEA? CONTACT ME</TextReveal>
            </h2>

            <FadeUp delay={0.14} y={14} className="flex flex-wrap items-center gap-3">
              <JaxonButton
                label="Contact Now"
                href={`mailto:${identity.email}`}
                variant="solid"
                icon="arrow"
              />
              <a
                href={identity.resumePath}
                download={identity.resumeFilename}
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#cacaca] bg-white px-4 py-3 text-sm font-medium text-[#0c0407] transition-colors hover:border-[#0c0407]"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#e5e5e5] bg-white px-3.5 py-3 text-xs font-medium text-[#333333] transition-colors hover:border-[#0c0407]"
              >
                {copied ? (
                  <>
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>{identity.email}</span>
                  </>
                )}
              </button>
            </FadeUp>

            <FadeUp
              delay={0.2}
              y={10}
              className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium text-[#666666]"
            >
              <a
                href={`tel:${identity.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0c0407]"
              >
                <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{identity.phone}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{identity.location}</span>
              </span>
            </FadeUp>
          </div>

          {/* 4 Footer Columns matching Jaxon Footer */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-6">
            <div>
              <h3 className="mb-4 text-[11px] font-bold tracking-[0.06em] text-[#0c0407] uppercase">
                Main
              </h3>
              <ul className="space-y-2.5 text-sm text-[#4c4c4c]">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-[#0c0407]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-bold tracking-[0.06em] text-[#0c0407] uppercase">
                Projects
              </h3>
              <ul className="space-y-2.5 text-sm text-[#4c4c4c]">
                {projects.slice(0, 4).map((proj) => (
                  <li key={proj.id}>
                    <a
                      href="#projects"
                      className="transition-colors hover:text-[#0c0407]"
                    >
                      {proj.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-bold tracking-[0.06em] text-[#0c0407] uppercase">
                Focus
              </h3>
              <ul className="space-y-2.5 text-sm text-[#4c4c4c]">
                <li>
                  <a href="#services" className="transition-colors hover:text-[#0c0407]">
                    Frontend
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#0c0407]">
                    Backend
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#0c0407]">
                    Database
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#0c0407]">
                    Infrastructure
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-[11px] font-bold tracking-[0.06em] text-[#0c0407] uppercase">
                Socials
              </h3>
              <ul className="space-y-2.5 text-sm text-[#4c4c4c]">
                <li>
                  <a
                    href={identity.github}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#0c0407]"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={identity.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#0c0407]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${identity.email}`}
                    className="transition-colors hover:text-[#0c0407]"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Centered Copyright Bar */}
        <div className="border-t border-[#e5e5e5] pt-6 text-center text-xs text-[#666666]">
          © {identity.year} {identity.name} — {identity.title}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
