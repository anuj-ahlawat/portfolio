"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Toaster } from "sonner";

import { BackToTop } from "@/components/common/back-to-top";
import { CustomCursor } from "@/components/common/custom-cursor";
import { LoadingScreen } from "@/components/common/loading-screen";
import { ScrollProgress } from "@/components/common/scroll-progress";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { Achievements } from "@/components/sections/achievements";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Profiles } from "@/components/sections/profiles";
import { Resume } from "@/components/sections/resume";
import { Skills } from "@/components/sections/skills";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

export function PortfolioShell() {
  const [loading, setLoading] = useState(true);

  useBodyScrollLock(loading);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen key="loader" onDone={() => setLoading(false)} />
        )}
      </AnimatePresence>

      <CustomCursor />
      <ScrollProgress />
      <Toaster
        position="bottom-right"
        theme="dark"
        toastOptions={{
          style: {
            background: "#0d1220",
            border: "1px solid rgba(0,245,255,0.2)",
            color: "#e5f7ff",
          },
        }}
      />
      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <Profiles />
        <Resume />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
