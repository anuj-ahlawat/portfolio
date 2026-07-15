"use client";

import { useMemo } from "react";

export function MatrixRain() {
  const cols = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        id: i,
        left: (i / 24) * 100 + Math.random() * 2,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 10,
        text: Array.from({ length: 22 })
          .map(() => "01アイウエオ#$%@"[Math.floor(Math.random() * 14)])
          .join(""),
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
      {cols.map((c) => (
        <div
          key={c.id}
          className="matrix-col"
          style={{
            left: `${c.left}%`,
            animationDuration: `${c.duration}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          {c.text}
        </div>
      ))}
    </div>
  );
}
