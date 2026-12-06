"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAward, faBug, faCode, faEnvelope, faGraduationCap, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";

import { Counter } from "@/components/common/counter";
import { SectionHeader } from "@/components/common/section-header";
import { ABOUT_CARDS, ABOUT_COLOR_MAP, ABOUT_INTERESTS } from "@/constants/about";
import { PROFILE } from "@/constants/profile";

export function About() {
  return (
    <section id="about" className="relative py-28 px-4 overflow-hidden">
      <div className="pointer-events-none absolute top-1/4 -left-40 h-80 w-80 rounded-full bg-[#8B5CF6]/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-1/4 -right-40 h-80 w-80 rounded-full bg-[#00F5FF]/10 blur-[100px]" />
      <div className="mx-auto max-w-6xl relative">
        <SectionHeader tag="About" title={<>About <span className="neon-text">Me</span></>} sub="Who I am, what I do, and where I'm headed." />
        <div className="grid items-start gap-14 lg:grid-cols-[320px_1fr]">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col items-center gap-5">
            <div className="relative">
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-[#00F5FF] via-[#8B5CF6] to-[#EC4899] opacity-40 blur-xl" />
              <div className="relative h-64 w-64 sm:h-72 sm:w-72 overflow-hidden rounded-2xl border border-[#00F5FF]/20 shadow-[0_0_60px_rgba(0,245,255,0.2)]">
                <Image src="/avatar.jpg" alt="Anuj Ahlawat" fill sizes="(max-width: 640px) 256px, 288px" className="object-cover object-center" />
              </div>
            </div>
            <div className="w-full neon-border rounded-2xl p-5 space-y-3 backdrop-blur-sm">
              <p className="flex items-center gap-2 font-mono text-sm text-cyan-100/75">
                <FontAwesomeIcon icon={faLocationDot} className="h-4 w-4 text-[#00F5FF]" /> {PROFILE.location}
              </p>
              <p className="flex items-center gap-2 font-mono text-sm text-cyan-100/75">
                <FontAwesomeIcon icon={faGraduationCap} className="h-4 w-4 text-[#8B5CF6]" /> B.Tech CSE @ Bennett
              </p>
              <div className="flex gap-3 pt-2 border-t border-white/5">
                {[
                  { href: PROFILE.github, icon: faGithub, label: "GitHub" },
                  { href: PROFILE.linkedin, icon: faLinkedin, label: "LinkedIn" },
                  { href: `mailto:${PROFILE.email}`, icon: faEnvelope, label: "Email" },
                ].map(({ href, icon, label }) => (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl glass hover:border-[#00F5FF]/40 hover:text-[#00F5FF] hover:shadow-[0_0_12px_rgba(0,245,255,0.2)] transition-all text-cyan-100/60">
                    <FontAwesomeIcon icon={icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="space-y-4">
              <h3 className="font-display text-3xl font-bold">Hi, I&apos;m <span className="neon-text">Anuj Ahlawat</span></h3>
              <div className="space-y-3 font-mono text-sm text-cyan-100/80 leading-relaxed">
                <p>I&apos;m a <span className="text-[#00F5FF]">B.Tech CSE student</span> @ Bennett University with a passion for <span className="text-[#EC4899] font-semibold">Cybersecurity</span>, <span className="text-[#8B5CF6] font-semibold">Full Stack Dev</span>, <span className="text-[#00F5FF] font-semibold">Cloud</span> and <span className="text-[#EC4899] font-semibold">AI/ML</span>.</p>
                <p>I&apos;ve built an AI-driven SIEM platform and MailTrace AI, an email-forensics and phishing-investigation platform, completed 300+ TryHackMe labs, and I&apos;m authoring a research paper on AI-powered zero-day phishing detection.</p>
                <p>I interned at <span className="text-[#00F5FF]">Airtel Digital (Xtelify)</span> as a Data Engineering Intern, working with Apache Spark, PySpark and geolocation APIs at production scale.</p>
              </div>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ABOUT_CARDS.map((c, i) => (
                <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -3 }} className="neon-border rounded-2xl p-4 group flex items-start gap-3">
                  <div className={`mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${ABOUT_COLOR_MAP[c.color]} shadow-md`}>
                    <c.icon className="h-4 w-4 text-[#0B0F19]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{c.title}</div>
                    <div className="mt-0.5 font-mono text-xs text-cyan-100/70">{c.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.5, delay: 0.3 }}>
              <p className="mb-3 font-mono text-[11px] text-cyan-100/55 uppercase tracking-[0.2em]">Interests</p>
              <div className="flex flex-wrap gap-2">
                {ABOUT_INTERESTS.map((t) => (
                  <motion.span key={t} whileHover={{ scale: 1.05 }} className="rounded-full border border-[#00F5FF]/25 bg-[#00F5FF]/5 px-3 py-1 text-[11px] font-mono text-[#00F5FF]/80 transition-all hover:bg-[#00F5FF]/10 hover:border-[#00F5FF]/50 hover:text-[#00F5FF] cursor-default">{t}</motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          <Counter to={8.14} suffix="" label="CGPA" icon={({ className }) => <FontAwesomeIcon icon={faGraduationCap} className={className} />} color="from-[#00F5FF] to-[#3b82f6]" decimals={2} />
          <Counter to={8} suffix="" label="Projects Built" icon={({ className }) => <FontAwesomeIcon icon={faBug} className={className} />} color="from-[#8B5CF6] to-[#EC4899]" />
          <Counter to={6} suffix="" label="Certifications" icon={({ className }) => <FontAwesomeIcon icon={faAward} className={className} />} color="from-[#EC4899] to-red-500" />
          <Counter to={250} suffix="+" label="DSA Problems" icon={({ className }) => <FontAwesomeIcon icon={faCode} className={className} />} color="from-emerald-400 to-[#00F5FF]" />
        </motion.div>
      </div>
    </section>
  );
}
