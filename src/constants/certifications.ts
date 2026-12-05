import { faCloud, faLock, faShieldHalved } from "@fortawesome/free-solid-svg-icons";

import { createFaIcon } from "@/components/common/fa-icon";
import type { Certification } from "@/types";

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Certified Ethical Hacker (CEH)",
    org: "EC-Council",
    color: "from-[#EC4899] to-red-500",
    icon: createFaIcon(faShieldHalved),
    date: "Completed",
    credential: "https://aspen.eccouncil.org/VerifyBadge?type=certification&a=88Khl91I+USCMAnJX4XgE9yu1g0cx1DCK2q3Ty3AtAI=",
  },
  {
    name: "Google Cybersecurity Certificate",
    org: "Google",
    color: "from-[#00F5FF] to-blue-500",
    icon: createFaIcon(faLock),
    date: "Completed",
    credential: "https://www.coursera.org/account/accomplishments/specialization/certificate/W1EK0A981BH7",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    org: "Amazon Web Services",
    color: "from-orange-500 to-yellow-500",
    icon: createFaIcon(faCloud),
    date: "Completed",
    credential: "https://www.credly.com/badges/0b474c22-9e7e-4f93-8bd4-f0b68cd55467",
  },
  {
    name: "AI Security",
    org: "TryHackMe",
    color: "from-[#8B5CF6] to-[#EC4899]",
    icon: createFaIcon(faShieldHalved),
    date: "Completed",
    credential: "https://tryhackme.com/certificate/THM-QSPNALYJKT",
  },
  {
    name: "SOC Level 1",
    org: "TryHackMe",
    color: "from-[#00F5FF] to-[#8B5CF6]",
    icon: createFaIcon(faLock),
    date: "Completed",
    credential: "https://tryhackme.com/certificate/THM-VAPVXYONRO",
  },
  {
    name: "Security & Compliance on Google Cloud",
    org: "Google",
    color: "from-emerald-400 to-[#00F5FF]",
    icon: createFaIcon(faCloud),
    date: "Completed",
  },
];
