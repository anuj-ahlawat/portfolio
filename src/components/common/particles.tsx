"use client";

import type { ParticlesProps } from "@/types";

const round2 = (value: number) => Math.round(value * 100) / 100;

const pseudoRandom = (seed: number) => {
  const value = Math.sin(seed * 773) * 43758.5453;
  return value - Math.floor(value);
};

export function Particles({ count = 35 }: ParticlesProps) {
  const particles = Array.from({ length: count }).map((_, i) => {
    const size = round2(pseudoRandom(i + 1) * 3 + 1);
    return {
      id: i,
      size,
      left: round2(pseudoRandom(i + 41) * 100),
      delay: round2(pseudoRandom(i + 81) * 20),
      duration: round2(pseudoRandom(i + 121) * 18 + 14),
      color: ["#00F5FF", "#8B5CF6", "#EC4899"][
        Math.floor(pseudoRandom(i + 161) * 3)
      ],
    };
  });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-75">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            background: p.color,
            boxShadow: `0 0 ${round2(p.size * 4)}px ${p.color}`,
            animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
