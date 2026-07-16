import { Briefcase, GraduationCap, Shield, Trophy } from "lucide-react";

import type { AboutCard } from "@/types";

export const ABOUT_CARDS: AboutCard[] = [
  {
    icon: GraduationCap,
    title: "Bennett University",
    desc: "B.Tech CSE · CGPA 8.14 · Sep 2023 – Present",
    color: "cyan",
  },
  {
    icon: Briefcase,
    title: "Data Eng. Intern · Airtel",
    desc: "Xtelify, Airtel Digital · Jun – Jul 2025",
    color: "purple",
  },
  {
    icon: Shield,
    title: "Cyber Practitioner",
    desc: "200+ TryHackMe labs · CEH certified",
    color: "pink",
  },
  {
    icon: Trophy,
    title: "SIH Hackathon",
    desc: "24th rank out of 650+ teams",
    color: "cyan",
  },
];

export const ABOUT_INTERESTS = [
  "offensive_security",
  "defensive_security",
  "ai_security",
  "cloud_security",
  "full_stack_development",
  "devsecops",
];

export const ABOUT_COLOR_MAP: Record<AboutCard["color"], string> = {
  cyan: "from-[#00F5FF]/20 to-transparent text-[#00F5FF] glow-cyan-box",
  purple: "from-[#8B5CF6]/20 to-transparent text-[#8B5CF6] glow-purple-box",
  pink: "from-[#EC4899]/20 to-transparent text-[#EC4899] glow-pink-box",
};
