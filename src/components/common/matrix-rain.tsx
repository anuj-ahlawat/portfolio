"use client";

const round2 = (value: number) => Math.round(value * 100) / 100;

const pseudoRandom = (seed: number) => {
  const value = Math.sin(seed * 999) * 43758.5453;
  return value - Math.floor(value);
};

export function MatrixRain() {
  const cols = Array.from({ length: 16 }).map((_, i) => ({
    id: i,
    left: round2((i / 16) * 100 + pseudoRandom(i + 1) * 3),
    duration: round2(10 + pseudoRandom(i + 31) * 12),
    delay: round2(pseudoRandom(i + 61) * 10),
    text: Array.from({ length: 18 })
      .map((_, j) => "01アイウエオ#$%@"[Math.floor(pseudoRandom(i * 18 + j + 91) * 11)])
      .join(""),
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-12 sm:opacity-15 [mask-image:radial-gradient(ellipse_at_30%_45%,transparent_0%,transparent_35%,rgba(0,0,0,0.45)_70%,rgba(0,0,0,0.85)_100%)]"
    >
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
