"use client";

import {
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Brain,
  ChevronDown,
  Cloud,
  Download,
  GitBranch as Github,
  Globe as Linkedin,
  Mail,
  MapPin,
  Shield,
} from "lucide-react";

import { MatrixRain } from "@/components/common/matrix-rain";
import { Particles } from "@/components/common/particles";
import { TypingText } from "@/components/common/typing-text";
import { Button } from "@/components/ui/button";
import { HERO_PHRASES } from "@/constants/navigation";
import { PROFILE } from "@/constants/profile";

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-200, 200], [10, -10]);
  const rotateY = useTransform(mouseX, [-200, 200], [-10, 10]);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden animated-gradient scanlines"
    >
      <div className="absolute inset-0 cyber-grid" />
      <MatrixRain />
      <Particles count={45} />
      <div className="scanbar" />
      <div className="pointer-events-none absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#8B5CF6]/30 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-[#00F5FF]/25 blur-[140px]" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[20rem] w-[20rem] -translate-x-1/2 rounded-full bg-[#EC4899]/20 blur-[160px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-4 pt-24 pb-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.45fr_1fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-5 inline-flex items-center gap-2 rounded-md glass px-3 py-1.5 text-[11px] font-mono"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F5FF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00F5FF]" />
              </span>
              <span className="text-cyan-300/90">
                STATUS: ONLINE // SEEKING OPPORTUNITIES
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h1 className="font-display text-5xl font-black tracking-tight sm:text-7xl lg:text-[5.5rem] leading-[0.92]">
                <span className="block text-white glitch" data-text="ANUJ">
                  ANUJ
                </span>
                <span className="block neon-text glitch" data-text="AHLAWAT">
                  AHLAWAT
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-6 font-mono text-xl font-semibold sm:text-2xl"
            >
              <span className="text-[#EC4899]">&gt;</span>{" "}
              <TypingText phrases={HERO_PHRASES} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-5 max-w-xl font-mono text-sm text-cyan-100/70 sm:text-base"
            >
              // {PROFILE.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] text-[#0B0F19] font-semibold shine glow-cyan-box hover:opacity-90"
              >
                <a href="#projects">
                  ./view_projects <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-white hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6] glow-purple-box"
              >
                <a href={PROFILE.resume} download>
                  <Download className="mr-2 h-4 w-4" /> download_resume
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#EC4899]/40 bg-[#EC4899]/10 text-white hover:bg-[#EC4899]/20 hover:border-[#EC4899]"
              >
                <a href="#contact">
                  <Mail className="mr-2 h-4 w-4" /> contact_me
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="mt-10 flex flex-wrap items-center gap-5 text-cyan-100/70 font-mono text-sm"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 transition-all hover:text-[#00F5FF] hover:scale-110"
              >
                <Github size={18} /> github
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 transition-all hover:text-[#00F5FF] hover:scale-110"
              >
                <Linkedin size={18} /> linkedin
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-1.5 transition-all hover:text-[#00F5FF] hover:scale-110"
              >
                <Mail size={18} /> email
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={16} /> {PROFILE.location}
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative mx-auto w-full max-w-sm"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mouseX.set(e.clientX - r.left - r.width / 2);
              mouseY.set(e.clientY - r.top - r.height / 2);
            }}
            onMouseLeave={() => {
              mouseX.set(0);
              mouseY.set(0);
            }}
          >
            <motion.div
              style={{ rotateX, rotateY, transformPerspective: 1000 }}
              className="relative"
            >
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-[#00F5FF] via-[#8B5CF6] to-[#EC4899] opacity-60 blur-xl" />
              <div className="relative terminal-window p-5 font-mono text-xs sm:text-sm">
                <div className="mb-3 flex items-center gap-1.5 border-b border-cyan-500/15 pb-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#00F5FF]" />
                  <span className="ml-2 text-[10px] text-cyan-300/60">
                    ~/anuj/whoami.sh
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div>
                    <span className="text-[#00F5FF]">$</span>{" "}
                    <span className="text-pink-300">whoami</span>
                  </div>
                  <div className="text-cyan-100">anuj-ahlawat</div>
                  <div>
                    <span className="text-[#00F5FF]">$</span>{" "}
                    <span className="text-pink-300">cat</span> profile.json
                  </div>
                  <div className="pl-2 text-cyan-100/90">
                    <div>
                      <span className="text-purple-300">name</span>:{" "}
                      <span className="text-emerald-300">&quot;Anuj Ahlawat&quot;</span>,
                    </div>
                    <div>
                      <span className="text-purple-300">role</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;CyberSec + FullStack&quot;
                      </span>
                      ,
                    </div>
                    <div>
                      <span className="text-purple-300">edu</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;B.Tech CSE @ Bennett&quot;
                      </span>
                      ,
                    </div>
                    <div>
                      <span className="text-purple-300">cgpa</span>:{" "}
                      <span className="text-yellow-300">8.14</span>,
                    </div>
                    <div>
                      <span className="text-purple-300">stack</span>:{" "}
                      <span className="text-emerald-300">[Next, Py, AWS, ML]</span>,
                    </div>
                    <div>
                      <span className="text-purple-300">passion</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;defending the web&quot;
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[#00F5FF]">$</span>{" "}
                    <span className="text-pink-300">curl</span> /api/status
                  </div>
                  <div className="text-emerald-400">
                    ✓ available_for_hire <span className="blink">_</span>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -left-6 top-12 glass rounded-md px-2.5 py-1.5 text-[11px] font-mono text-[#00F5FF] glow-cyan-box"
              >
                <Shield className="inline h-3.5 w-3.5 mr-1" /> CEH
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -right-4 top-28 glass rounded-md px-2.5 py-1.5 text-[11px] font-mono text-[#8B5CF6] glow-purple-box"
              >
                <Cloud className="inline h-3.5 w-3.5 mr-1" /> AWS
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -left-3 -bottom-3 glass rounded-md px-2.5 py-1.5 text-[11px] font-mono text-[#EC4899] glow-pink-box"
              >
                <Brain className="inline h-3.5 w-3.5 mr-1" /> AI/ML
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyan-300/70"
        >
          <ChevronDown size={24} />
        </motion.div>
      </div>
    </section>
  );
}
