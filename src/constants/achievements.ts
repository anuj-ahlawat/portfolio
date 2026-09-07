import { faBookOpen, faCode, faFlag, faShieldHalved, faTrophy } from "@fortawesome/free-solid-svg-icons";

import { createFaIcon } from "@/components/common/fa-icon";
import type { AchievementHighlight } from "@/types";

export const ACHIEVEMENT_HIGHLIGHTS: AchievementHighlight[] = [
  {
    icon: createFaIcon(faFlag),
    title: "HackTheBox Cyber Apocalypse CTF 2026",
    desc: "Achieved global rank 632 among more than 6,000 teams.",
  },
  {
    icon: createFaIcon(faShieldHalved),
    title: "TryHackMe Hacker Holidays 2026",
    desc: "Completed all 14 rooms in the security challenge series.",
  },
  {
    icon: createFaIcon(faTrophy),
    title: "Smart India Hackathon (SIH)",
    desc: "Led a team in SmartBU Hackathon 2025, securing 24th rank out of 650+ teams.",
  },
  {
    icon: createFaIcon(faBookOpen),
    title: "Research Paper",
    desc: "Authoring a paper on AI-driven IDS for detecting zero-day phishing attacks.",
  },
  {
    icon: createFaIcon(faCode),
    title: "Data Structures & Algorithms",
    desc: "Solved 250+ DSA problems across LeetCode, CodeStudio, and other platforms.",
  },
];
