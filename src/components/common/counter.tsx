"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { CounterProps } from "@/types";

export function Counter({ to, suffix = "", label, icon: Icon, color, decimals = 0 }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t0 = performance.now();
    const dur = 1800;
    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(to * eased);
      if (p < 1) requestAnimationFrame(step);
      else setN(to);
    };
    requestAnimationFrame(step);
  }, [inView, to]);

  const display = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -4 }}
      className="relative overflow-hidden rounded-2xl glass p-6 text-center border border-white/5 hover:border-[#00F5FF]/20 transition-colors"
    >
      <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${color} opacity-15 blur-2xl`} />
      <div className={`relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${color} shadow-lg`}>
        <Icon className="h-6 w-6 text-[#0B0F19]" />
      </div>
      <div className="relative neon-text font-display text-4xl font-black tabular-nums">
        {display}{suffix}
      </div>
      <div className="relative mt-2 font-mono text-xs text-cyan-100/55 uppercase tracking-wider">{label}</div>
    </motion.div>
  );
}
