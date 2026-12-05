"use client";

import {
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faChevronDown,
  faCloud,
  faCode,
  faCodeBranch,
  faDownload,
  faEnvelope,
  faGraduationCap,
  faLocationDot,
  faRobot,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";

import { MatrixRain } from "@/components/common/matrix-rain";
import { Particles } from "@/components/common/particles";
import { TypingText } from "@/components/common/typing-text";
import { Button } from "@/components/ui/button";
import { HERO_PHRASES } from "@/constants/navigation";
import { PROFILE } from "@/constants/profile";

const FLOATING_BADGES = [
  {
    icon: faShieldHalved,
    label: "Cybersecurity",
    color: "text-[#00F5FF] border-[#00F5FF]/40 bg-[#00F5FF]/10",
    position: "absolute -left-6 top-10 sm:-left-12",
    delay: 0,
    dir: -1,
  },
  {
    icon: faCloud,
    label: "Cloud Security",
    color: "text-[#8B5CF6] border-[#8B5CF6]/40 bg-[#8B5CF6]/10",
    position: "absolute -right-4 top-8 sm:-right-10",
    delay: 0.5,
    dir: 1,
  },
  {
    icon: faCodeBranch,
    label: "DevSecOps",
    color: "text-amber-400 border-amber-400/40 bg-amber-400/10",
    position: "absolute -top-5 left-1/2 -translate-x-1/2",
    delay: 0.75,
    dir: -1,
  },
  {
    icon: faRobot,
    label: "AI/ML",
    color: "text-[#EC4899] border-[#EC4899]/40 bg-[#EC4899]/10",
    position: "absolute -left-3 bottom-8 sm:-left-10",
    delay: 1,
    dir: -1,
  },
  {
    icon: faCode,
    label: "Full-Stack",
    color: "text-emerald-400 border-emerald-400/40 bg-emerald-400/10",
    position: "absolute -right-2 bottom-10 sm:-right-10",
    delay: 1.5,
    dir: 1,
  },
];

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-200, 200], [8, -8]);
  const rotateY = useTransform(mouseX, [-200, 200], [-8, 8]);

  return (
    <section
      id="home"
      className="relative isolate min-h-screen [overflow:clip] animated-gradient scanlines"
    >
      <div className="absolute inset-0 cyber-grid" />
      <MatrixRain />
      <Particles count={40} />
      <div className="scanbar" />
      <div className="pointer-events-none absolute top-0 left-0 h-[28rem] w-[28rem] rounded-full bg-[#8B5CF6]/18 blur-[120px] -translate-x-1/3 -translate-y-1/4" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-[#00F5FF]/12 blur-[120px] translate-x-1/3 translate-y-1/4" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[18rem] w-[18rem] rounded-full bg-[#EC4899]/8 blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-24 pb-16">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.4fr_1fr]">

          {/* ─── LEFT: Text ─── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00F5FF]/30 bg-[#00F5FF]/5 px-4 py-2 text-[11px] font-mono backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-cyan-300/90 tracking-wider">AVAILABLE FOR OPPORTUNITIES</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="font-mono text-sm text-[#EC4899] mb-3 tracking-widest uppercase"
            >
              &gt; Hello, World. I&apos;m
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display leading-none">
                <span className="block text-5xl font-black tracking-tight text-white sm:text-7xl lg:text-[5.5rem] glitch" data-text="ANUJ">ANUJ</span>
                <span className="block text-5xl font-black tracking-tight neon-text sm:text-7xl lg:text-[5.5rem] glitch" data-text="AHLAWAT">AHLAWAT</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-5 flex items-center gap-2 font-mono text-xl sm:text-2xl"
            >
              <span className="text-[#EC4899] font-bold">{"//"}</span>
              <TypingText phrases={HERO_PHRASES} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-5 max-w-[500px] text-base text-cyan-100/65 leading-relaxed border-l-2 border-[#00F5FF]/30 pl-4"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button asChild size="lg" className="bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] text-[#0B0F19] font-bold shine glow-cyan-box hover:opacity-90 transition-opacity px-7">
                <a href="#projects">
                  View Projects <FontAwesomeIcon icon={faArrowRight} className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-white hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6] px-7">
                <a href={PROFILE.resume} download>
                  <FontAwesomeIcon icon={faDownload} className="mr-2 h-4 w-4" /> Resume
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-[#EC4899]/40 bg-[#EC4899]/10 text-white hover:bg-[#EC4899]/20 hover:border-[#EC4899] px-7">
                <a href="#contact">
                  <FontAwesomeIcon icon={faEnvelope} className="mr-2 h-4 w-4" /> Contact
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="mt-8 flex flex-wrap items-center gap-5 font-mono text-sm text-cyan-100/45"
            >
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#00F5FF] transition-colors group">
                <FontAwesomeIcon icon={faGithub} className="group-hover:scale-110 transition-transform" /> GitHub
              </a>
              <span className="text-cyan-100/20">·</span>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#00F5FF] transition-colors group">
                <FontAwesomeIcon icon={faLinkedin} className="group-hover:scale-110 transition-transform" /> LinkedIn
              </a>
              <span className="text-cyan-100/20">·</span>
              <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-1.5 hover:text-[#00F5FF] transition-colors group">
                <FontAwesomeIcon icon={faEnvelope} className="group-hover:scale-110 transition-transform" /> Email
              </a>
              <span className="hidden sm:flex items-center gap-1.5">
                <span className="text-cyan-100/20">·</span>
                <FontAwesomeIcon icon={faLocationDot} className="h-3" /> {PROFILE.location}
              </span>
              <span className="hidden sm:flex items-center gap-1.5">
                <span className="text-cyan-100/20">·</span>
                <FontAwesomeIcon icon={faGraduationCap} className="h-3" /> Bennett University
              </span>
            </motion.div>
          </div>

          {/* ─── RIGHT: Profile photo ─── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto hidden lg:flex w-full max-w-sm items-center justify-center"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mouseX.set(e.clientX - r.left - r.width / 2);
              mouseY.set(e.clientY - r.top - r.height / 2);
            }}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
          >
            <motion.div style={{ rotateX, rotateY, transformPerspective: 1200 }} className="relative">
              <div className="absolute inset-0 rounded-full bg-[#00F5FF]/20 blur-3xl scale-125 -z-10" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-2 rounded-full"
                style={{ background: "conic-gradient(from 0deg, #00F5FF, #8B5CF6, #EC4899, #00F5FF)", padding: "3px", borderRadius: "50%" }}
              >
                <div className="h-full w-full rounded-full bg-[#0B0F19]" />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-5 rounded-full border border-dashed border-[#00F5FF]/15"
              />
              <div className="relative z-10 h-72 w-72 overflow-hidden rounded-full border-[5px] border-[#0B0F19] shadow-[0_0_80px_rgba(0,245,255,0.3)]">
                <Image src="/avatar.jpg" alt="Anuj Ahlawat — Cybersecurity & Full Stack Developer" fill className="object-cover object-center" priority />
              </div>
              {FLOATING_BADGES.map((b) => (
                <motion.div
                  key={b.label}
                  className={`${b.position} z-20`}
                  animate={{ y: [0, b.dir * 10, 0] }}
                  transition={{ duration: 3 + b.delay, repeat: Infinity, delay: b.delay, ease: "easeInOut" }}
                >
                  <div className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-mono font-semibold uppercase backdrop-blur-md shadow-xl ${b.color}`}>
                    <FontAwesomeIcon icon={b.icon} className="h-3.5 w-3.5 flex-shrink-0" />
                    {b.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          aria-label="Scroll to About"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-cyan-300/40 hover:text-[#00F5FF] transition-colors"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase">Scroll</span>
          <FontAwesomeIcon icon={faChevronDown} className="h-5 w-5" />
        </motion.a>
      </div>
    </section>
  );
}
