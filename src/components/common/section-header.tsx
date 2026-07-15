"use client";

import { motion } from "framer-motion";

import type { SectionHeaderProps } from "@/types";

export function SectionHeader({ tag, title, sub }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-12 text-center"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#00F5FF]/30 bg-[#00F5FF]/5 px-3 py-1 text-[11px] font-mono text-[#00F5FF]">
        <span className="text-[#EC4899]">//</span> {tag}
      </div>
      <h2 className="font-display text-3xl font-black tracking-tight sm:text-5xl">
        {title}
      </h2>
      {sub && (
        <p className="mx-auto mt-3 max-w-2xl font-mono text-sm text-cyan-100/70">
          {sub}
        </p>
      )}
    </motion.div>
  );
}
