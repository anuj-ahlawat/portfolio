"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import type { CounterProps } from "@/types";

export function Counter({ to, suffix = "", label, icon: Icon, color }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const t0 = performance.now();
    const dur = 1600;

    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [inView, to]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-xl glass p-6 text-center"
    >
      <div
        className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${color} opacity-15 blur-2xl`}
      />
      <div
        className={`relative mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${color}`}
      >
        <Icon className="h-5 w-5 text-[#0B0F19]" />
      </div>
      <div className="relative neon-text font-display text-4xl font-black">
        {n}
        {suffix}
      </div>
      <div className="relative mt-1 font-mono text-xs text-cyan-100/70">{label}</div>
    </motion.div>
  );
}
