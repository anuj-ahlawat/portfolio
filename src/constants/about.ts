import { faBriefcase, faGraduationCap, faShieldHalved, faTrophy } from "@fortawesome/free-solid-svg-icons";

import { createFaIcon } from "@/components/common/fa-icon";
import type { AboutCard } from "@/types";

export const ABOUT_CARDS: AboutCard[] = [
  {
    icon: createFaIcon(faGraduationCap),
    title: "Bennett University",
    desc: "B.Tech CSE · CGPA 8.14 · Sep 2023 – May 2027",
    color: "cyan",
  },
  {
    icon: createFaIcon(faBriefcase),
    title: "Data Eng. Intern · Airtel",
    desc: "Xtelify, Airtel Digital · Jun – Jul 2025",
    color: "purple",
  },
  {
    icon: createFaIcon(faShieldHalved),
    title: "Cyber Practitioner",
    desc: "CEH · SOC Level 1 · AI Security",
    color: "pink",
  },
  {
    icon: createFaIcon(faTrophy),
    title: "Competitive Security",
    desc: "HTB Cyber Apocalypse · Global rank 632",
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
  "soc_blue_team",
];

export const ABOUT_COLOR_MAP: Record<AboutCard["color"], string> = {
  cyan: "from-[#00F5FF] to-[#3b82f6]",
  purple: "from-[#8B5CF6] to-[#EC4899]",
  pink: "from-[#EC4899] to-red-500",
};
