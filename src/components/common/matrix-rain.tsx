"use client";

const pseudoRandom = (seed: number) => {
  const value = Math.sin(seed * 999) * 43758.5453;
  return value - Math.floor(value);
};

export function MatrixRain() {
  const cols = Array.from({ length: 24 }).map((_, i) => ({
        id: i,
        left: (i / 24) * 100 + pseudoRandom(i + 1) * 2,
        duration: 8 + pseudoRandom(i + 31) * 12,
        delay: pseudoRandom(i + 61) * 10,
        text: Array.from({ length: 22 })
          .map((_, j) => "01アイウエオ#$%@"[Math.floor(pseudoRandom(i * 22 + j + 91) * 11)])
          .join(""),
      }));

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
