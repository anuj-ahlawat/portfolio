"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useCallback, useEffect, useState } from "react";

import { SkillCard } from "@/components/cards/skill-card";
import { SectionHeader } from "@/components/common/section-header";
import { SKILL_GROUPS } from "@/constants/skills";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

export function Skills() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  useBodyScrollLock(activeIndex !== null);
  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => setActiveIndex((i) => (i !== null && i > 0 ? i - 1 : SKILL_GROUPS.length - 1)), []);
  const next = useCallback(() => setActiveIndex((i) => (i !== null && i < SKILL_GROUPS.length - 1 ? i + 1 : 0)), []);

  useEffect(() => {
    if (activeIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeIndex, close, prev, next]);

  const activeGroup = activeIndex !== null ? SKILL_GROUPS[activeIndex] : null;

  return (
    <section id="skills" className="relative py-28 px-4 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-25" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader tag="Tech Stack" title={<>My <span className="neon-text">Skills</span></>} sub="Technologies and tools I work with." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SKILL_GROUPS.map((g, i) => (<SkillCard key={g.title} group={g} index={i} onClick={() => setActiveIndex(i)} />))}
        </div>
      </div>
      <AnimatePresence>
        {activeGroup && activeIndex !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md px-4" onClick={close}>
            <motion.div role="dialog" aria-modal="true" aria-label={activeGroup.title} initial={{ opacity: 0, scale: 0.85, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.85, y: 30 }} transition={{ type: "spring", duration: 0.5, bounce: 0.3 }} className="relative w-full max-w-lg terminal-window p-7" onClick={(e) => e.stopPropagation()}>
              <button onClick={close} className="absolute top-4 right-4 rounded-xl p-2 text-cyan-100/50 hover:text-[#EC4899] hover:bg-[#EC4899]/10 transition-all" aria-label="Close modal">
                <FontAwesomeIcon icon={faXmark} className="h-5 w-5" />
              </button>
              <div className="mb-5 flex items-center gap-1.5 border-b border-cyan-500/10 pb-4">
                <div className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" /><div className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" /><div className="h-2.5 w-2.5 rounded-full bg-[#00F5FF]" />
                <span className="ml-2 text-[10px] text-cyan-300/50 font-mono">~/skills/{activeGroup.title.toLowerCase().replace(/[&\s/]+/g, "-")}</span>
              </div>
              <div className="flex items-center gap-4 mb-7">
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${activeGroup.color} shadow-xl`}>
                  <activeGroup.icon className="h-8 w-8 text-[#0B0F19]" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{activeGroup.title}</h3>
                  <p className="font-mono text-xs text-cyan-100/50 mt-0.5">{activeGroup.items.length} technologies</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeGroup.items.map((item, i) => (
                  <motion.span key={item} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }} whileHover={{ scale: 1.05 }}
                    className="rounded-xl border border-[#00F5FF]/20 bg-[#00F5FF]/5 px-3 py-1.5 font-mono text-xs text-cyan-100 hover:border-[#00F5FF] hover:text-[#00F5FF] hover:bg-[#00F5FF]/10 transition-all cursor-default">{item}</motion.span>
                ))}
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-cyan-500/10 pt-5">
                <button onClick={prev} className="flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs text-cyan-100/50 hover:text-[#00F5FF] hover:bg-[#00F5FF]/5 transition-all">
                  <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-3" /> Prev
                </button>
                <span className="font-mono text-[11px] text-cyan-100/30">{activeIndex + 1} / {SKILL_GROUPS.length}</span>
                <button onClick={next} className="flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs text-cyan-100/50 hover:text-[#00F5FF] hover:bg-[#00F5FF]/5 transition-all">
                  Next <FontAwesomeIcon icon={faChevronRight} className="h-3 w-3" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
