import { faChartLine, faCode, faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

import { createFaIcon } from "@/components/common/fa-icon";
import { PROFILE } from "@/constants/profile";

export const PROFILES = [
  { name: "GitHub", handle: "@anuj-ahlawat", note: "Projects & open source", href: PROFILE.github, icon: createFaIcon(faGithub) },
  { name: "LinkedIn", handle: "@anujahlawat07", note: "Professional network", href: PROFILE.linkedin, icon: createFaIcon(faLinkedin) },
  { name: "TryHackMe", handle: "@anujahlawat2410", note: "Security learning & labs", href: PROFILE.tryhackme, icon: createFaIcon(faShieldHalved) },
  { name: "LeetCode", handle: "@anuj-ahlawat", note: "Problem solving", href: PROFILE.leetcode, icon: createFaIcon(faCode) },
  { name: "Codolio", handle: "@anuj-ahlawat", note: "250+ DSA problems", href: PROFILE.codolio, icon: createFaIcon(faChartLine) },
];
