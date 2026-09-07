"use client";

import type { ParticlesProps } from "@/types";

const pseudoRandom = (seed: number) => {
  const value = Math.sin(seed * 773) * 43758.5453;
  return value - Math.floor(value);
};

export function Particles({ count = 35 }: ParticlesProps) {
  const particles = Array.from({ length: count }).map((_, i) => ({
        id: i,
        size: pseudoRandom(i + 1) * 3 + 1,
        left: pseudoRandom(i + 41) * 100,
        delay: pseudoRandom(i + 81) * 20,
        duration: pseudoRandom(i + 121) * 18 + 14,
        color: ["#00F5FF", "#8B5CF6", "#EC4899"][
          Math.floor(pseudoRandom(i + 161) * 3)
        ],
      }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
            animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
