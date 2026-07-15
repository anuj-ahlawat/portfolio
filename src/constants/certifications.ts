import { Cloud, Lock, Shield } from "lucide-react";

import type { Certification } from "@/types";

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Certified Ethical Hacker (CEH)",
    org: "EC-Council",
    color: "from-[#EC4899] to-red-500",
    icon: Shield,
  },
  {
    name: "Google Cybersecurity Certificate",
    org: "Google",
    color: "from-[#00F5FF] to-blue-500",
    icon: Lock,
  },
  {
    name: "AWS Certified Cloud Practitioner",
    org: "Amazon Web Services",
    color: "from-orange-500 to-yellow-500",
    icon: Cloud,
  },
];
