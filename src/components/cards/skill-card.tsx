"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import type { SkillCardProps } from "@/types";

export function SkillCard({ group, index }: SkillCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-xl glass p-5 transition-all hover:border-[#00F5FF]/40"
    >
      <div
        className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${group.color} opacity-10 blur-2xl transition-opacity group-hover:opacity-30`}
      />
      <div className="relative">
        <div
          className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br ${group.color}`}
        >
          <group.icon className="h-5 w-5 text-[#0B0F19]" />
        </div>
        <h3 className="mb-3 text-lg font-bold font-display">{group.title}</h3>
        <div className="flex flex-wrap gap-1.5">
          {group.items.map((it, i) => (
            <motion.span
              key={it}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.05 + i * 0.03 }}
              className="rounded border border-[#00F5FF]/15 bg-[#00F5FF]/5 px-2 py-1 font-mono text-[11px] text-cyan-100 transition-all hover:border-[#00F5FF] hover:text-[#00F5FF] hover:bg-[#00F5FF]/10"
            >
              {it}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
