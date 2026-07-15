import {
  Brain,
  Cloud,
  Code2,
  Database,
  Layers,
  Lock,
  Server,
  Shield,
  Terminal,
} from "lucide-react";

import type { SkillGroup } from "@/types";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    icon: Code2,
    color: "from-[#00F5FF] to-[#0ea5e9]",
    items: ["Python", "JavaScript", "TypeScript", "C/C++", "SQL", "Bash/Shell"],
  },
  {
    title: "Frontend",
    icon: Layers,
    color: "from-[#8B5CF6] to-[#06b6d4]",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Shadcn UI"],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-[#8B5CF6] to-[#3b82f6]",
    items: ["FastAPI", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Databases",
    icon: Database,
    color: "from-emerald-400 to-teal-500",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    title: "Cybersecurity",
    icon: Shield,
    color: "from-[#EC4899] to-red-500",
    items: [
      "SIEM Fundamentals",
      "Incident Response",
      "Log Analysis",
      "Vulnerability Assessment",
      "Network Security",
      "Threat Detection",
      "OWASP Top 10",
      "CIA Triad",
      "AuthN & AuthZ",
    ],
  },
  {
    title: "AI & Automation",
    icon: Brain,
    color: "from-[#8B5CF6] to-[#EC4899]",
    items: [
      "Machine Learning",
      "Generative AI",
      "LLMs",
      "RAG",
      "Python Automation",
      "AI Security",
    ],
  },
  {
    title: "Cloud",
    icon: Cloud,
    color: "from-sky-400 to-[#00F5FF]",
    items: ["AWS", "EC2", "S3", "Lambda"],
  },
  {
    title: "DevOps & Tools",
    icon: Terminal,
    color: "from-zinc-400 to-slate-500",
    items: ["Git", "Docker", "Linux/Unix", "VS Code", "Postman"],
  },
  {
    title: "Security Tools",
    icon: Lock,
    color: "from-orange-500 to-[#EC4899]",
    items: ["Wireshark", "Nmap", "Burp Suite", "Metasploit", "Kali Linux"],
  },
];
