"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import { BOOT_LINES } from "@/constants/navigation";
import type { LoadingScreenProps } from "@/types";

export function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [lines, setLines] = useState<string[]>([]);
  const doneCalled = useRef(false);

  const finish = useCallback(() => {
    if (doneCalled.current) return;
    doneCalled.current = true;
    onDone();
  }, [onDone]);

  useEffect(() => {
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 18 + 6;
        if (next >= 100) {
          clearInterval(interval);
          doneTimer = setTimeout(finish, 350);
          return 100;
        }
        return next;
      });
    }, 90);

    return () => {
      clearInterval(interval);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [finish]);

  useEffect(() => {
    const timers = BOOT_LINES.map((l, idx) =>
      setTimeout(() => {
        setLines((prev) => (prev.includes(l) ? prev : [...prev, l]));
      }, idx * 160),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0F19] px-4"
    >
      <div className="cyber-grid absolute inset-0 opacity-50" />
      <div className="relative w-full max-w-xl">
        <div className="terminal-window p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#00F5FF]" />
              <span className="ml-2 text-[11px] text-cyan-300/70">
                ~/anuj-ahlawat /boot
              </span>
            </div>
            <button
              type="button"
              onClick={finish}
              className="rounded-md border border-cyan-500/20 px-2 py-0.5 font-mono text-[10px] text-cyan-300/60 hover:border-[#00F5FF]/50 hover:text-[#00F5FF] transition-colors"
            >
              SKIP [ESC]
            </button>
          </div>
          <div className="font-mono text-xs space-y-1 min-h-[180px]">
            {lines.map((l, i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-cyan-300/90"
              >
                {l}
                {i === lines.length - 1 && (
                  <span className="blink ml-1">_</span>
                )}
              </motion.div>
            ))}
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] text-cyan-300/70 mb-1">
              <span className="text-[#EC4899]">[ DECRYPTING ]</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-cyan-500/10">
              <motion.div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-[#00F5FF] via-[#8B5CF6] to-[#EC4899]"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
