"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

import { SectionHeader } from "@/components/common/section-header";
import { CERTIFICATIONS } from "@/constants/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="CERTIFICATIONS"
          title={
            <>
              &gt; <span className="neon-text">verified credentials</span>
            </>
          }
          sub="Industry-recognized credentials in security and cloud."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-xl glass p-5"
            >
              <div
                className={`absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${c.color} opacity-20 blur-2xl transition-opacity group-hover:opacity-50`}
              />
              <div className="relative flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${c.color}`}
                >
                  <c.icon className="h-5 w-5 text-[#0B0F19]" />
                </div>
                <div>
                  <h3 className="font-display font-semibold">{c.name}</h3>
                  <p className="font-mono text-xs text-cyan-100/70">{c.org}</p>
                  <div className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-[#00F5FF]">
                    <Award className="h-3 w-3" /> VERIFIED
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
