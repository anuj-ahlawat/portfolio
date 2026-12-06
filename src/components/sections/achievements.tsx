"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAward, faBug, faShieldHalved, faTrophy } from "@fortawesome/free-solid-svg-icons";

import { Counter } from "@/components/common/counter";
import { SectionHeader } from "@/components/common/section-header";
import { ACHIEVEMENT_HIGHLIGHTS } from "@/constants/achievements";

export function Achievements() {
  return (
    <section className="relative py-28 px-4 overflow-hidden">
      <div className="mx-auto max-w-6xl relative">
        <SectionHeader tag="Achievements" title={<>Achievements &amp; <span className="neon-text">Highlights</span></>} sub="Numbers that show consistency and grit." />
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          <Counter to={300} suffix="+" label="TryHackMe Labs" icon={({ className }) => <FontAwesomeIcon icon={faShieldHalved} className={className} />} color="from-[#EC4899] to-red-500" />
          <Counter to={24} suffix="th" label="SIH Rank / 650+ Teams" icon={({ className }) => <FontAwesomeIcon icon={faTrophy} className={className} />} color="from-yellow-500 to-orange-500" />
          <Counter to={7} suffix="" label="Security Projects" icon={({ className }) => <FontAwesomeIcon icon={faBug} className={className} />} color="from-[#8B5CF6] to-[#EC4899]" />
          <Counter to={6} suffix="" label="Industry Certifications" icon={({ className }) => <FontAwesomeIcon icon={faAward} className={className} />} color="from-[#00F5FF] to-blue-500" />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {ACHIEVEMENT_HIGHLIGHTS.map((a, i) => {
            const isLastOdd = i === ACHIEVEMENT_HIGHLIGHTS.length - 1 && ACHIEVEMENT_HIGHLIGHTS.length % 2 === 1;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ x: 4 }}
                className={`neon-border rounded-2xl p-5 flex items-start gap-4 hover:border-[#00F5FF]/40 transition-colors ${isLastOdd ? "md:col-span-2" : ""}`}
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00F5FF]/15 to-[#EC4899]/15 ring-1 ring-[#00F5FF]/25 shadow-md">
                  <a.icon className="h-5 w-5 text-[#00F5FF]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-white">{a.title}</h4>
                  <p className="mt-1 font-mono text-xs text-cyan-100/75 leading-relaxed">{a.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
