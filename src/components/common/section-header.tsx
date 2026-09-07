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
      {/* Tag pill */}
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00F5FF]/25 bg-[#00F5FF]/5 px-5 py-2 text-[11px] font-mono text-[#00F5FF] backdrop-blur-sm">
        <span className="text-[#EC4899] font-bold">//</span> {tag}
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
