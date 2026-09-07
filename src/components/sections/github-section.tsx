"use client";

/* GitHub stat services return dynamically generated image URLs that are not stable Next image assets. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";

import { SectionHeader } from "@/components/common/section-header";
import {
  GITHUB_CONTRIBUTION_GRAPH,
  GITHUB_STAT_CARDS,
} from "@/constants/github";

export function GitHubSection() {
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
    <section className="relative py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="GITHUB.ACTIVITY"
          title={
            <>
              Code <span className="neon-text">Stream</span>
            </>
          }
          sub="Live data from GitHub — streaks, languages and contributions."
        />

        <div ref={ref} className="grid gap-4 lg:grid-cols-3">
          {GITHUB_STAT_CARDS.map((src, i) => (
            <div
              key={i}
              className={`neon-border rounded-xl p-4 flex items-center justify-center min-h-[200px] hover-lift reveal${inView ? " in-view" : ""}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <img
                src={src}
                alt="GitHub stat"
                className="max-w-full h-auto"
                onError={(e) => {
                  e.currentTarget.style.opacity = "0.3";
                }}
              />
            </div>
          ))}
        </div>

        <div
          className={`mt-4 neon-border rounded-xl p-4 flex items-center justify-center overflow-x-auto reveal${inView ? " in-view" : ""}`}
          style={{ transitionDelay: "0.3s" }}
        >
          <img
            src={GITHUB_CONTRIBUTION_GRAPH}
            alt="Contribution graph"
            className="w-full max-w-4xl"
            onError={(e) => {
              e.currentTarget.style.opacity = "0.3";
            }}
          />
        </div>
      </div>
    </section>
  );
}
