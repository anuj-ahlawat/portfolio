"use client";

import { motion } from "framer-motion";
import { Award, Bug, Shield, Trophy } from "lucide-react";

import { Counter } from "@/components/common/counter";
import { SectionHeader } from "@/components/common/section-header";
import { ACHIEVEMENT_HIGHLIGHTS } from "@/constants/achievements";

export function Achievements() {
  return (
    <section className="relative py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="ACHIEVEMENTS"
          title={
            <>
              &gt; <span className="neon-text">trophy room</span>
            </>
          }
          sub="Numbers that show consistency and grit."
        />

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          <Counter
            to={100}
            suffix="+"
            label="TryHackMe Labs"
            icon={Shield}
            color="from-[#EC4899] to-red-500"
          />
          <Counter
            to={24}
            suffix="th"
            label="SIH Rank / 650+ Teams"
            icon={Trophy}
            color="from-yellow-500 to-orange-500"
          />
          <Counter
            to={4}
            suffix="+"
            label="Security Projects"
            icon={Bug}
            color="from-[#8B5CF6] to-[#EC4899]"
          />
          <Counter
            to={3}
            suffix=""
            label="Industry Certifications"
            icon={Award}
            color="from-[#00F5FF] to-blue-500"
          />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {ACHIEVEMENT_HIGHLIGHTS.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="neon-border rounded-xl p-5 flex items-start gap-4"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00F5FF]/20 to-[#EC4899]/20 ring-1 ring-[#00F5FF]/30">
                <a.icon className="h-5 w-5 text-[#00F5FF]" />
              </div>
              <div>
                <h4 className="font-display font-semibold">{a.title}</h4>
                <p className="mt-1 font-mono text-xs text-cyan-100/70">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
