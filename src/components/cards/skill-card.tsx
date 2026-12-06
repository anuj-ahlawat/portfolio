"use client";

import { motion, useInView } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExpand } from "@fortawesome/free-solid-svg-icons";
import { useRef } from "react";
import type { SkillCardProps } from "@/types";

export function SkillCard({ group, index, onClick }: SkillCardProps & { onClick?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } : undefined}
      className="group relative overflow-hidden rounded-2xl glass p-5 transition-colors hover:border-[#00F5FF]/40 cursor-pointer"
    >
      <div className={`absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br ${group.color} opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-25`} />
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${group.color} shadow-lg`}>
            <group.icon className="h-6 w-6 text-[#0B0F19]" />
          </div>
          <FontAwesomeIcon icon={faExpand} className="h-3.5 w-3.5 text-cyan-100/20 transition-all group-hover:text-[#00F5FF] group-hover:scale-110" />
        </div>
        <h3 className="mb-3 text-lg font-bold font-display">{group.title}</h3>
        <div className="flex flex-wrap gap-1.5">
          {group.items.slice(0, 6).map((it, i) => (
            <motion.span
              key={it}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.05 + i * 0.03 }}
              className="rounded-lg border border-[#00F5FF]/15 bg-[#00F5FF]/5 px-2 py-1 font-mono text-[11px] text-cyan-100 transition-all hover:border-[#00F5FF] hover:text-[#00F5FF] hover:bg-[#00F5FF]/10"
            >
              {it}
            </motion.span>
          ))}
          {group.items.length > 6 && (
            <span className="rounded-lg border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-2 py-1 font-mono text-[11px] text-purple-300">
              +{group.items.length - 6} more
            </span>
          )}
        </div>
        <p className="mt-3 font-mono text-[10px] text-cyan-100/45 group-hover:text-[#00F5FF]/75 transition-colors">click to explore →</p>
      </div>
    </motion.div>
  );
}
