"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { NAV_ITEMS } from "@/constants/navigation";
import { PROFILE } from "@/constants/profile";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", s);
    return () => window.removeEventListener("scroll", s);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`fixed left-0 right-0 top-0 z-40 transition-all ${scrolled ? "py-3" : "py-5"}`}
    >
      <div
        className={`mx-auto max-w-6xl px-4 transition-all ${scrolled ? "glass-strong rounded-xl mx-4 md:mx-auto" : ""}`}
      >
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-display font-bold">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-[#00F5FF] to-[#8B5CF6] glow-cyan-box">
              <span className="text-xs text-[#0B0F19] font-bold">&lt;AA/&gt;</span>
            </div>
            <span className="hidden sm:inline neon-text text-lg">anuj_ahlawat</span>
          </a>

          <div className="hidden md:flex items-center gap-1 font-mono">
            {NAV_ITEMS.map((i) => (
              <a
                key={i.href}
                href={i.href}
                className="rounded px-2.5 py-1 text-xs text-cyan-100/70 transition-colors hover:bg-cyan-400/10 hover:text-[#00F5FF]"
              >
                {i.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              asChild
              size="sm"
              className="hidden sm:flex bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] text-[#0B0F19] font-semibold hover:opacity-90 glow-cyan-box"
            >
              <a href={PROFILE.resume} download>
                <Download className="mr-1 h-4 w-4" />
                resume.pdf
              </a>
            </Button>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-white"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-1 pt-3 font-mono">
                {NAV_ITEMS.map((i) => (
                  <a
                    key={i.href}
                    href={i.href}
                    onClick={() => setOpen(false)}
                    className="rounded px-3 py-2 text-xs text-cyan-100/80 hover:bg-cyan-400/10"
                  >
                    {i.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
