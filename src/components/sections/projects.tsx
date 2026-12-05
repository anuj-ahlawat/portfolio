"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { ProjectCard } from "@/components/cards/project-card";
import { SectionHeader } from "@/components/common/section-header";
import { PROJECTS } from "@/constants/projects";
import type { ProjectCategory } from "@/types";

const FILTERS: Array<"All" | ProjectCategory> = ["All", "Cybersecurity", "AI/ML", "Full Stack", "Cloud", "SIEM", "DevSecOps"];

export function Projects() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const visible = active === "All" ? PROJECTS : PROJECTS.filter((project) => project.categories.includes(active));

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
                onClick={() => setActive(filter)}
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
                <ProjectCard project={p} index={i} />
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
    </section>
  );
}
