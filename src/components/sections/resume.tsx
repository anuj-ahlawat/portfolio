"use client";

import { Download, Eye, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { SectionHeader } from "@/components/common/section-header";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/constants/profile";

const RESUME_HIGHLIGHTS = [
  { label: "Focus", value: "Cybersecurity + Software Engineering" },
  { label: "Experience", value: "Data Engineering Intern at Airtel Digital" },
  { label: "Education", value: "B.Tech CSE, Bennett University · CGPA 8.14" },
  { label: "Credentials", value: "CEH, Google Cybersecurity, AWS CCP, SOC L1, AI Security, GCP Security" },
];

export function Resume() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { rootMargin: "-30px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="resume" className="section-shell relative">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          tag="Resume"
          title={
            <>
              My <span className="neon-text">Resume</span>
            </>
          }
          sub="View or download my latest resume."
        />

        <div
          ref={ref}
          className={`overflow-hidden rounded-2xl neon-border reveal${inView ? " in-view" : ""}`}
        >
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            {/* Left — preview */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#00F5FF]/10 via-[#8B5CF6]/10 to-[#EC4899]/10 p-7 sm:p-9">
              <div>
                <FileText className="h-12 w-12 text-[#00F5FF]" />
                <p className="mt-6 font-mono text-xs text-[#EC4899] uppercase tracking-widest">
                  ANUJ_AHLAWAT_RESUME.PDF
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold leading-tight">
                  Ready for the next challenge.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cyan-100/65">
                  Cybersecurity, full-stack engineering, data systems, cloud, and applied AI.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] font-semibold text-[#0B0F19] shine"
                >
                  <a href={PROFILE.resume} download>
                    <Download className="mr-2 h-4 w-4" /> Download PDF
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-white hover:bg-[#8B5CF6]/20"
                >
                  <a href={PROFILE.resume} target="_blank" rel="noreferrer">
                    <Eye className="mr-2 h-4 w-4" /> Preview
                  </a>
                </Button>
              </div>
            </div>

            {/* Right — highlights grid */}
            <div className="grid gap-px bg-[#00F5FF]/10 sm:grid-cols-2">
              {RESUME_HIGHLIGHTS.map(({ label, value }) => (
                <div key={label} className="bg-[#0D1220] p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00F5FF]">
                    {label}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-cyan-50/85">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
