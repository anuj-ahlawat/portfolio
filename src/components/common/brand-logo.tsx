import { useId } from "react";

interface BrandLogoProps {
  compactOnMobile?: boolean;
}

export function BrandLogo({ compactOnMobile = false }: BrandLogoProps) {
  const strokeGradId = useId();
  const fillGradId = useId();

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Standalone precision hexagonal AA monogram */}
      <span className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <span className="pointer-events-none absolute inset-1 rounded-full bg-[#00F5FF]/15 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="relative h-10 w-10 drop-shadow-[0_0_10px_rgba(0,245,255,0.2)]"
        >
          <defs>
            <linearGradient id={strokeGradId} x1="5" y1="3" x2="35" y2="37" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00F5FF" />
              <stop offset="55%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
            <linearGradient id={fillGradId} x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#111827" />
              <stop offset="100%" stopColor="#090D16" />
            </linearGradient>
          </defs>

          {/* Pointed-top hexagon frame */}
          <path
            d="M20 2.5L35 11.2V28.8L20 37.5L5 28.8V11.2L20 2.5Z"
            fill={`url(#${fillGradId})`}
            stroke={`url(#${strokeGradId})`}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Subtle inner hex facet */}
          <path
            d="M20 5.8L32.2 12.9V27.1L20 34.2L7.8 27.1V12.9L20 5.8Z"
            stroke="rgba(0, 245, 255, 0.14)"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          {/* Primary 'A' chevron */}
          <path
            d="M12.2 27.2L20 10.6L27.8 27.2"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Secondary inner 'A' chevron (forms interlocking AA) */}
          <path
            d="M15.4 25.2L20 16.4L24.6 25.2"
            stroke="#00F5FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Precision core node */}
          <circle cx="20" cy="27.2" r="1.5" fill="#EC4899" />
        </svg>
      </span>

      <span className={compactOnMobile ? "hidden sm:inline-flex items-baseline gap-1.5 font-display text-[15px] tracking-[0.06em]" : "inline-flex items-baseline gap-1.5 font-display text-[15px] tracking-[0.06em]"}>
        <span className="font-bold text-white">ANUJ</span>
        <span className="font-semibold text-[#00F5FF]">AHLAWAT</span>
      </span>
    </span>
  );
}
