"use client";

import { motion } from "framer-motion";
import type { SectionHeaderProps } from "@/types";

export function SectionHeader({ tag, title, sub }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mb-14 text-center"
    >
      {/* Section eyebrow */}
      <div className="mb-3 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#00F5FF]/85">
        <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#00F5FF]/70" />
        <span>{tag}</span>
        <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#8B5CF6]/70" />
      </div>

      {/* Main title */}
      <h2 className="font-display text-3xl font-black tracking-tight sm:text-5xl">
        {title}
      </h2>

      {/* Divider */}
      <div className="mt-5 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-[#00F5FF]/50 to-transparent" />

      {/* Subtitle */}
      {sub && (
        <p className="mx-auto mt-4 max-w-2xl text-sm text-cyan-100/55 leading-relaxed">
          {sub}
        </p>
      )}
    </motion.div>
  );
}
