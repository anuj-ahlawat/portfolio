"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faDownload,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/common/brand-logo";
import { NAV_ITEMS } from "@/constants/navigation";
import { PROFILE } from "@/constants/profile";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", s, { passive: true });
    return () => window.removeEventListener("scroll", s);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const ids = ["home", ...NAV_ITEMS.map((i) => i.href.slice(1))];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -60%", threshold: [0, 0.25, 0.5] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* ── Main bar ── */}
      <div
        className={`mx-auto transition-all duration-500 ${
          scrolled
            ? "mt-3 max-w-5xl rounded-2xl glass-strong border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] px-5 py-3"
            : "max-w-7xl px-6 py-5"
        }`}
      >
        <div className="flex items-center justify-between gap-6">

          {/* Brand */}
          <a
            href="#home"
            className="group flex items-center flex-shrink-0 rounded-xl px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
            aria-label="Anuj Ahlawat — Back to top"
          >
            <BrandLogo compactOnMobile />
          </a>

          {/* Desktop nav — centered */}
          <nav className="hidden lg:flex items-center gap-0.5 rounded-xl border border-white/6 bg-white/3 px-2 py-1.5 backdrop-blur-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative whitespace-nowrap px-3.5 py-1.5 rounded-lg font-sans text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? "text-[#0B0F19]"
                      : "text-cyan-100/55 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav"
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Social mini-links — desktop only */}
            <div className="hidden xl:flex items-center gap-1 mr-1">
              <a href={PROFILE.github} target="_blank" rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-cyan-100/45 hover:text-[#00F5FF] hover:bg-[#00F5FF]/8 transition-all"
                aria-label="GitHub">
                <FontAwesomeIcon icon={faGithub} className="h-3.5 w-3.5" />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-cyan-100/45 hover:text-[#00F5FF] hover:bg-[#00F5FF]/8 transition-all"
                aria-label="LinkedIn">
                <FontAwesomeIcon icon={faLinkedin} className="h-3.5 w-3.5" />
              </a>
              <div className="w-px h-4 bg-white/10 mx-1" />
            </div>

            {/* Resume CTA */}
            <motion.a
              href={PROFILE.resume}
              download
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="hidden sm:flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] px-4 py-2 font-mono text-[12px] font-bold text-[#0B0F19] shadow-[0_0_20px_rgba(0,245,255,0.25)] hover:shadow-[0_0_28px_rgba(0,245,255,0.4)] transition-shadow"
            >
              <FontAwesomeIcon icon={faDownload} className="h-3 w-3" />
              Resume
            </motion.a>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setOpen(!open)}
              className="flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.15 }}
                >
                  <FontAwesomeIcon icon={open ? faXmark : faBars} className="h-4 w-4" />
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* ── Mobile drawer ── */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
              className="overflow-hidden lg:hidden"
            >
              <div className="border-t border-white/8 mt-3 pt-4 pb-2 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = active === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`rounded-xl px-4 py-3 font-sans text-sm font-medium transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-[#00F5FF]/15 to-[#8B5CF6]/15 text-[#00F5FF] border border-[#00F5FF]/25"
                          : "text-cyan-100/70 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}

                {/* Mobile social + resume */}
                <div className="mt-3 flex items-center gap-2 border-t border-white/8 pt-4">
                  <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-cyan-100/60 hover:text-[#00F5FF]">
                    <FontAwesomeIcon icon={faGithub} className="h-4 w-4" />
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-cyan-100/60 hover:text-[#00F5FF]">
                    <FontAwesomeIcon icon={faLinkedin} className="h-4 w-4" />
                  </a>
                  <a href={PROFILE.resume} download
                    className="ml-auto flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] px-5 py-2.5 font-mono text-[12px] font-bold text-[#0B0F19]">
                    <FontAwesomeIcon icon={faDownload} className="h-3 w-3" />
                    Resume
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
