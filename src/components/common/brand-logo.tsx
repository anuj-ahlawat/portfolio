import { Code2 } from "lucide-react";

interface BrandLogoProps {
  compactOnMobile?: boolean;
}

export function BrandLogo({ compactOnMobile = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Clean developer code icon */}
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-[#00F5FF]/25 bg-[#0D1220]/90 text-[#00F5FF] shadow-[0_0_16px_rgba(0,245,255,0.1)] transition-all duration-300 group-hover:border-[#00F5FF]/60 group-hover:bg-[#00F5FF]/10 group-hover:shadow-[0_0_20px_rgba(0,245,255,0.22)] motion-reduce:transition-none">
        <Code2 className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
      </span>

      {/* Refined title-case wordmark */}
      <span
        className={
          compactOnMobile
            ? "hidden sm:inline-flex items-baseline gap-1 font-display text-[17px] tracking-tight"
            : "inline-flex items-baseline gap-1 font-display text-[17px] tracking-tight"
        }
      >
        <span className="font-bold text-white transition-colors duration-300 group-hover:text-cyan-50 motion-reduce:transition-none">
          Anuj
        </span>
        <span className="font-bold bg-gradient-to-r from-[#00F5FF] via-[#60A5FA] to-[#8B5CF6] bg-clip-text text-transparent">
          Ahlawat
        </span>
      </span>
    </span>
  );
}
