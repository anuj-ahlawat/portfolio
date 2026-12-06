"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faLayerGroup,
  faScaleBalanced,
  faShieldHalved,
  faSliders,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { useCallback, useEffect, useState } from "react";

import { ProjectCard } from "@/components/cards/project-card";
import { SectionHeader } from "@/components/common/section-header";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/constants/projects";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import type { ProjectCategory } from "@/types";

const FILTERS: Array<"All" | ProjectCategory> = ["All", "Cybersecurity", "AI/ML", "Full Stack", "Cloud", "SIEM", "DevSecOps"];

export function Projects() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const visible = active === "All" ? PROJECTS : PROJECTS.filter((project) => project.categories.includes(active));

  const [inspectedIndex, setInspectedIndex] = useState<number | null>(null);
  useBodyScrollLock(inspectedIndex !== null);

  const close = useCallback(() => setInspectedIndex(null), []);
  const prev = useCallback(
    () => setInspectedIndex((i) => (i !== null && visible.length > 0 ? (i > 0 ? i - 1 : visible.length - 1) : null)),
    [visible.length],
  );
  const next = useCallback(
    () => setInspectedIndex((i) => (i !== null && visible.length > 0 ? (i < visible.length - 1 ? i + 1 : 0) : null)),
    [visible.length],
  );

  useEffect(() => {
    if (inspectedIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [inspectedIndex, close, prev, next]);

  const inspectedProject = inspectedIndex !== null ? visible[inspectedIndex] ?? null : null;

  return (
    <section id="projects" className="relative py-28 px-4 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-15" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-[600px] rounded-full bg-[#8B5CF6]/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader
          tag="Projects"
          title={<>My <span className="neon-text">Projects</span></>}
          sub="Things I have built and am building."
        />

        {/* Filter pills */}
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects by category">
          {FILTERS.map((filter) => {
            const count = filter === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(filter)).length;
            return (
              <motion.button
                key={filter}
                type="button"
                aria-pressed={active === filter}
                onClick={() => {
                  setInspectedIndex(null);
                  setActive(filter);
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-all duration-200 ${
                  active === filter
                    ? "border-[#00F5FF] bg-[#00F5FF] text-[#0B0F19] shadow-[0_0_24px_rgba(0,245,255,.3)] font-semibold"
                    : "border-[#00F5FF]/20 bg-[#00F5FF]/5 text-cyan-100/55 hover:border-[#00F5FF]/50 hover:text-[#00F5FF] hover:bg-[#00F5FF]/10"
                }`}
              >
                {filter} <span className={`ml-1 text-[10px] ${active === filter ? "text-[#0B0F19]/70" : "text-cyan-100/35"}`}>({count})</span>
              </motion.button>
            );
          })}
        </div>

        {/* Projects grid */}
        <div className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
                className="h-full"
              >
                <ProjectCard
                  project={p}
                  index={i}
                  onInspectArchitecture={() => setInspectedIndex(i)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visible.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-dashed border-[#00F5FF]/20 py-14 text-center font-mono text-sm text-cyan-100/40"
          >
            No projects in this category yet.
          </motion.p>
        )}
      </div>

      {/* Architecture & Threat Model modal */}
      <AnimatePresence>
        {inspectedProject?.architecture && inspectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${inspectedProject.title} — Architecture & Threat Model`}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ type: "spring", duration: 0.45, bounce: 0.25 }}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto terminal-window p-6 sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={close}
                className="sticky float-right top-0 rounded-xl p-2 text-cyan-100/50 hover:text-[#EC4899] hover:bg-[#EC4899]/10 transition-all"
                aria-label="Close architecture modal"
              >
                <FontAwesomeIcon icon={faXmark} className="h-5 w-5" />
              </button>

              <div className="mb-5 flex items-center gap-1.5 border-b border-cyan-500/10 pb-4 pr-10">
                <div className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#00F5FF]" />
                <span className="ml-2 text-[10px] text-cyan-300/60 font-mono truncate">
                  ~/architecture-threat-model · {inspectedProject.date}
                </span>
              </div>

              <div className="flex items-start gap-4 mb-5">
                <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${inspectedProject.color} shadow-lg`}>
                  <inspectedProject.icon className="h-5 w-5 text-[#0B0F19]" />
                </div>
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#00F5FF]">
                    <FontAwesomeIcon icon={faLayerGroup} className="h-3 w-3" />
                    Architecture &amp; Threat Model
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-white leading-snug">
                    {inspectedProject.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {inspectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2 py-0.5 font-mono text-[10px] text-[#8B5CF6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-100/45 mb-1.5">System Overview</p>
                  <p className="text-cyan-50/85 leading-relaxed">{inspectedProject.architecture.overview}</p>
                </div>

                <div className="rounded-xl border border-[#00F5FF]/20 bg-[#00F5FF]/[0.03] p-4">
                  <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#00F5FF] mb-2">
                    <FontAwesomeIcon icon={faSliders} className="h-3 w-3" />
                    Key Design Decisions
                  </p>
                  <ul className="space-y-2 text-cyan-100/75 leading-relaxed">
                    {inspectedProject.architecture.designDecisions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#00F5FF] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#EC4899]/20 bg-[#EC4899]/[0.03] p-4">
                  <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#EC4899] mb-2">
                    <FontAwesomeIcon icon={faShieldHalved} className="h-3 w-3" />
                    Security Controls
                  </p>
                  <ul className="space-y-2 text-cyan-100/75 leading-relaxed">
                    {inspectedProject.architecture.securityControls.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#EC4899] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/[0.03] p-4">
                  <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#8B5CF6] mb-2">
                    <FontAwesomeIcon icon={faScaleBalanced} className="h-3 w-3" />
                    Tech Trade-offs
                  </p>
                  <ul className="space-y-2 text-cyan-100/75 leading-relaxed">
                    {inspectedProject.architecture.tradeOffs.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cyan-500/10 pt-4">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={prev}
                    className="flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs text-cyan-100/55 hover:text-[#00F5FF] hover:bg-[#00F5FF]/5 transition-all"
                  >
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-3" /> Prev
                  </button>
                  <span className="px-2 font-mono text-[11px] text-cyan-100/35">
                    {inspectedIndex + 1} / {visible.length}
                  </span>
                  <button
                    type="button"
                    onClick={next}
                    className="flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs text-cyan-100/55 hover:text-[#00F5FF] hover:bg-[#00F5FF]/5 transition-all"
                  >
                    Next <FontAwesomeIcon icon={faChevronRight} className="h-3 w-3" />
                  </button>
                </div>

                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="border-[#EC4899]/35 bg-[#EC4899]/10 text-white hover:bg-[#EC4899]/20 hover:border-[#EC4899]/60"
                >
                  <a href={inspectedProject.github} target="_blank" rel="noreferrer">
                    <FontAwesomeIcon icon={faGithub} className="mr-1.5 h-3.5 w-3.5" /> View Source
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
