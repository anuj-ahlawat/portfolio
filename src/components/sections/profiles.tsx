"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

import { SectionHeader } from "@/components/common/section-header";
import { PROFILES } from "@/constants/profiles";

export function Profiles() {
  return (
    <section id="profiles" className="section-shell overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#8B5CF6]/5 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="PROFILES.JSON" title={<>Coding <span className="neon-text">Profiles</span></>} sub="Find me on these competitive programming and security platforms." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILES.map((profile, index) => (
            <motion.a
              key={profile.name}
              href={profile.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group rounded-2xl glass p-5 hover:border-[#00F5FF]/40 transition-colors relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00F5FF]/0 to-[#8B5CF6]/0 group-hover:from-[#00F5FF]/5 group-hover:to-[#8B5CF6]/5 transition-all duration-500" />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#00F5FF]/20 to-[#8B5CF6]/20 ring-1 ring-[#00F5FF]/20 group-hover:ring-[#00F5FF]/50 transition-all shadow-md">
                    <profile.icon className="h-6 w-6 text-[#00F5FF]" />
                  </div>
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="h-3.5 w-3.5 text-cyan-100/25 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EC4899]" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{profile.name}</h3>
                <p className="font-mono text-xs text-[#00F5FF] mt-0.5">{profile.handle}</p>
                <p className="mt-2 text-xs text-cyan-100/50 leading-relaxed">{profile.note}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
