"use client";

import { motion } from "framer-motion";

import { SectionHeader } from "@/components/common/section-header";
import {
  GITHUB_CONTRIBUTION_GRAPH,
  GITHUB_STAT_CARDS,
} from "@/constants/github";

export function GitHubSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="GITHUB.ACTIVITY"
          title={
            <>
              &gt; <span className="neon-text">code stream</span>
            </>
          }
          sub="Live data from GitHub — streaks, languages and contributions."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {GITHUB_STAT_CARDS.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="neon-border rounded-xl p-4 flex items-center justify-center min-h-[200px]"
            >
              <img
                src={src}
                alt="GitHub stat"
                className="max-w-full h-auto"
                onError={(e) => {
                  e.currentTarget.style.opacity = "0.3";
                }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-4 neon-border rounded-xl p-4 flex items-center justify-center overflow-x-auto"
        >
          <img
            src={GITHUB_CONTRIBUTION_GRAPH}
            alt="Contribution graph"
            className="w-full max-w-4xl"
            onError={(e) => {
              e.currentTarget.style.opacity = "0.3";
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
