"use client";

import { motion } from "framer-motion";

import { SectionHeader } from "@/components/common/section-header";
import {
  ABOUT_CARDS,
  ABOUT_COLOR_MAP,
  ABOUT_INTERESTS,
} from "@/constants/about";

export function About() {
  return (
    <section id="about" className="relative py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="ABOUT.ME"
          title={
            <>
              &gt; <span className="neon-text">whoami</span>
            </>
          }
          sub="A B.Tech CSE student at Bennett University, blending offensive security with full-stack engineering."
        />

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 font-mono text-sm text-cyan-100/85 leading-relaxed"
          >
            <div className="terminal-window p-5">
              <p>
                I&apos;m a{" "}
                <span className="text-[#00F5FF]">B.Tech CSE student</span> @
                Bennett University with a passion for{" "}
                <span className="neon-text font-semibold">Cybersecurity</span>,{" "}
                <span className="neon-text font-semibold">
                  Full Stack Development
                </span>
                ,{" "}
                <span className="neon-text font-semibold">Cloud Computing</span>{" "}
                and <span className="neon-text font-semibold">AI/ML</span>.
              </p>
              <p className="mt-3">
                Currently building an{" "}
                <span className="text-[#EC4899]">AI-driven SIEM platform</span>{" "}
                for real-time threat detection, completed{" "}
                <span className="text-[#8B5CF6]">100+ TryHackMe labs</span>,
                and authored a research paper on AI-powered zero-day phishing
                detection.
              </p>
              <p className="mt-3">
                <span className="text-[#00F5FF]">$</span>{" "}
                <span className="text-pink-300">grep</span> -i &quot;interests&quot;
                ./me
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {ABOUT_INTERESTS.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-[#00F5FF]/30 bg-[#00F5FF]/5 px-2 py-0.5 text-[11px] text-[#00F5FF]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_CARDS.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="neon-border rounded-xl p-5 group"
              >
                <div
                  className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${ABOUT_COLOR_MAP[c.color]} ring-1 ring-white/10`}
                >
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="text-base font-semibold text-white">{c.title}</div>
                <div className="mt-1 font-mono text-xs text-cyan-100/70">
                  {c.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
