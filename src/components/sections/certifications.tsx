"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faAward,
  faCalendarDays,
  faCircleCheck,
  faFileShield,
} from "@fortawesome/free-solid-svg-icons";

import { SectionHeader } from "@/components/common/section-header";
import { CERTIFICATIONS } from "@/constants/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-28 px-4 overflow-hidden">
      <div className="mx-auto max-w-6xl relative">
        <SectionHeader tag="Certifications" title={<>Certifications &amp; <span className="neon-text">Credentials</span></>} sub="Industry-recognized credentials and milestones earned." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -6, scale: 1.02 }} className="group relative flex h-full flex-col overflow-hidden rounded-2xl glass p-5 sm:p-6 hover:border-[#00F5FF]/40 transition-all">
              <div className={`absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${c.color} opacity-15 blur-2xl transition-opacity duration-500 group-hover:opacity-35`} />
              <div className="relative flex flex-1 items-start gap-4">
                <div className={`flex h-13 w-13 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${c.color} p-3 shadow-lg`}>
                  <c.icon className="h-6 w-6 text-[#0B0F19]" />
                </div>
                <div className="flex flex-1 min-w-0 h-full flex-col">
                  <h3 className="font-display font-bold text-sm text-white leading-snug">{c.name}</h3>
                  <p className="font-mono text-xs text-cyan-100/70 mt-0.5">{c.org}</p>
                  <div
                    className={`mt-2.5 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] rounded-full px-2.5 py-0.5 ${
                      c.credential
                        ? "text-[#00F5FF] bg-[#00F5FF]/10"
                        : "text-emerald-400 bg-emerald-400/10"
                    }`}
                  >
                    <FontAwesomeIcon icon={c.credential ? faAward : faCircleCheck} className="h-3 w-3" />
                    {c.credential ? "VERIFIED" : "COMPLETED"}
                  </div>
                  {c.date && <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-cyan-100/55"><FontAwesomeIcon icon={faCalendarDays} className="h-3 w-3" /> {c.date}</p>}
                  <div className="mt-auto pt-3.5">
                    {c.credential ? (
                      <a href={c.credential} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-xs text-[#EC4899] hover:text-[#00F5FF] transition-colors group/link">
                        View credential <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="h-3 w-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#00F5FF]/15 bg-[#00F5FF]/5 px-2.5 py-1 font-mono text-[11px] text-cyan-100/70">
                        <FontAwesomeIcon icon={faFileShield} className="h-3 w-3 text-[#00F5FF]/85" />
                        Certificate on file · Available on request
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
