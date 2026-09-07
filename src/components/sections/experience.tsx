"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt } from "@fortawesome/free-solid-svg-icons";

import { SectionHeader } from "@/components/common/section-header";
import { Badge } from "@/components/ui/badge";
import { EXPERIENCES } from "@/constants/experience";

export function Experience() {
  return (
    <section id="experience" className="relative py-28 px-4 overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#00F5FF]/8 blur-[120px]" />
      <div className="mx-auto max-w-4xl relative">
        <SectionHeader tag="EXPERIENCE.LOG" title={<>My <span className="neon-text">Experience</span></>} sub="My work and project experience so far." />
        <div className="relative pl-8">
          <div className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-[#00F5FF] via-[#8B5CF6] to-[#EC4899]" />
          {EXPERIENCES.map((exp, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }} className="relative pb-12 last:pb-0">
              <div className={`absolute -left-[1.85rem] top-2 h-4 w-4 rounded-full bg-gradient-to-br ${exp.color} ring-4 ring-[#0B0F19] shadow-lg`}>
                <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${exp.color} animate-ping opacity-40`} />
              </div>
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }} className="neon-border rounded-2xl p-6 hover:border-[#00F5FF]/40 transition-colors backdrop-blur-sm">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display text-xl font-bold">{exp.role}</h3>
                    <p className="font-mono text-sm text-[#00F5FF] mt-0.5 font-semibold">{exp.company}</p>
                    <p className="font-mono text-xs text-cyan-100/50 mt-0.5">{exp.location}</p>
                  </div>
                  <Badge variant="outline" className="border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#8B5CF6] font-mono text-xs px-3 py-1">{exp.duration}</Badge>
                </div>
                <ul className="space-y-2.5 text-sm text-cyan-100/80">
                  {exp.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <FontAwesomeIcon icon={faBolt} className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#00F5FF]" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (<span key={tech} className="rounded-lg border border-[#00F5FF]/20 bg-[#00F5FF]/5 px-2.5 py-1 font-mono text-[10px] text-[#00F5FF]">{tech}</span>))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
