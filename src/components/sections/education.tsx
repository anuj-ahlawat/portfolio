"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookOpen, faCalendarDays, faLocationDot } from "@fortawesome/free-solid-svg-icons";

import { SectionHeader } from "@/components/common/section-header";
import { EDUCATION } from "@/constants/education";

export function Education() {
  return (
    <section id="education" className="section-shell overflow-hidden">
      <div className="mx-auto max-w-4xl">
        <SectionHeader tag="Education" title={<>My <span className="neon-text">Education</span></>} sub="My academic journey and qualifications." />
        <div className="relative pl-8">
          <div className="absolute bottom-4 left-2 top-4 w-px bg-gradient-to-b from-[#00F5FF] via-[#8B5CF6] to-[#EC4899]" />
          {EDUCATION.map((item, i) => (
            <motion.article key={item.degree} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.6, delay: i * 0.1 }} className="relative neon-border rounded-2xl p-6 sm:p-8 mb-8 last:mb-0 hover:border-[#00F5FF]/40 transition-colors">
              <div className="absolute -left-[34px] top-8 flex h-5 w-5 items-center justify-center rounded-full bg-[#00F5FF] ring-4 ring-[#0B0F19] shadow-[0_0_12px_rgba(0,245,255,0.5)]">
                <FontAwesomeIcon icon={faBookOpen} className="h-2.5 w-2.5 text-[#0B0F19]" />
              </div>
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                  <p className="font-mono text-xs text-[#00F5FF] font-semibold tracking-wide">{item.institution}</p>
                  <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">{item.degree}</h3>
                </div>
                <span className="h-fit w-fit rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-3 py-1 font-mono text-xs text-purple-300">{item.detail}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-cyan-100/65">
                <span className="flex items-center gap-1.5"><FontAwesomeIcon icon={faCalendarDays} className="h-3.5 w-3.5 text-[#00F5FF]/80" />{item.duration}</span>
                <span className="flex items-center gap-1.5"><FontAwesomeIcon icon={faLocationDot} className="h-3.5 w-3.5 text-[#00F5FF]/80" />{item.location}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.focus.map((focus) => (<span key={focus} className="rounded-lg border border-[#00F5FF]/20 bg-[#00F5FF]/5 px-2.5 py-1 font-mono text-[11px] text-cyan-100/80">{focus}</span>))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
