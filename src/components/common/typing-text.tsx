"use client";

import { useEffect, useState } from "react";

import type { TypingTextProps } from "@/types";

export function TypingText({ phrases }: TypingTextProps) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = phrases[idx % phrases.length];
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;
    const t = setTimeout(
      () => {
        if (!del) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) {
            pauseTimer = setTimeout(() => setDel(true), 1400);
          }
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setIdx((prev) => prev + 1);
          }
        }
      },
      del ? 40 : 70,
    );

    return () => {
      clearTimeout(t);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [text, del, idx, phrases]);

  return (
    <span className="neon-text">
      {text}
      <span className="ml-1 inline-block h-[0.9em] w-[2px] animate-pulse bg-[#00F5FF] align-middle" />
    </span>
  );
}
