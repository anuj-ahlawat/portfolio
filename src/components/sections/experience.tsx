"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

import { SectionHeader } from "@/components/common/section-header";
import { Badge } from "@/components/ui/badge";
import { EXPERIENCES } from "@/constants/experience";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          tag="EXPERIENCE.LOG"
          title={
            <>
              &gt; <span className="neon-text">work history</span>
            </>
          }
          sub="Real-world impact on production systems."
        />

        <div className="relative pl-8">
          <div className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-[#00F5FF] via-[#8B5CF6] to-[#EC4899]" />
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative pb-12"
            >
              <div
                className={`absolute -left-[1.85rem] top-1 h-4 w-4 rounded-full bg-gradient-to-br ${exp.color} ring-4 ring-[#0B0F19] glow-pink-box`}
              >
                <div
                  className={`absolute inset-0 rounded-full bg-gradient-to-br ${exp.color} animate-ping opacity-50`}
                />
              </div>
              <div className="neon-border rounded-xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold">{exp.role}</h3>
                    <p className="font-mono text-sm text-[#00F5FF]">{exp.company}</p>
                    <p className="font-mono text-xs text-cyan-100/60">
                      {exp.location}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#8B5CF6] font-mono text-xs"
                  >
                    {exp.duration}
                  </Badge>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-cyan-100/85">
                  {exp.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <Zap className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#00F5FF]" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
