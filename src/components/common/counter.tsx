"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { CounterProps } from "@/types";

export function Counter({ to, suffix = "", label, icon: Icon, color, decimals = 0 }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [started, setStarted] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (inView) {
      const raf = requestAnimationFrame(() => setStarted(true));
      return () => cancelAnimationFrame(raf);
    }

    const checkPosition = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.05) {
        setStarted(true);
      }
    };

    const t1 = setTimeout(checkPosition, 150);
    const t2 = setTimeout(checkPosition, 900);
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition, { passive: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, [inView]);

  useEffect(() => {
    if (!started) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    if (prefersReduced) {
      rafId = requestAnimationFrame(() => setN(to));
      return () => cancelAnimationFrame(rafId);
    }

    const t0 = performance.now();
    const dur = 1200;

    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(to * eased);
      if (p < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setN(to);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, to]);

  const display = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="relative overflow-hidden rounded-2xl glass p-6 text-center border border-white/5 hover:border-[#00F5FF]/25 transition-colors"
    >
      <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${color} opacity-15 blur-2xl`} />
      <div className={`relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${color} shadow-lg`}>
        <Icon className="h-6 w-6 text-[#0B0F19]" />
      </div>
      <div className="relative neon-text font-display text-4xl font-black tabular-nums">
        {display}{suffix}
      </div>
      <div className="relative mt-2 font-mono text-xs text-cyan-100/70 uppercase tracking-wider">{label}</div>
    </motion.div>
  );
}
