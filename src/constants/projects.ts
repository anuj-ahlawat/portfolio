import { faBookOpen, faNetworkWired, faMagnifyingGlass, faShieldHalved } from "@fortawesome/free-solid-svg-icons";

import { createFaIcon } from "@/components/common/fa-icon";
import { PROFILE } from "@/constants/profile";
import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    title: "AI-Powered SIEM Threat Detection",
    date: "Feb 2026",
    desc: "AI-driven SIEM platform using ML models trained on CICIDS2017 to detect and classify network attacks in real time.",
    stack: ["Next.js", "Python", "Scikit-Learn", "CICIDS2017", "TypeScript"],
    features: [
      "Real-time threat monitoring dashboard",
      "Automated detection: DoS, brute-force, port scans, botnet",
      "Alerting & event visualization",
    ],
    icon: createFaIcon(faShieldHalved),
    color: "from-[#EC4899] to-[#8B5CF6]",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&q=80",
    live: "#",
    github: PROFILE.github,
    categories: ["SIEM", "AI/ML", "Cybersecurity"],
  },
  {
    title: "Network Packet Analyzer",
    date: "Jan 2026",
    desc: "Python-based packet analyzer using Scapy to capture and inspect network traffic across multiple protocols.",
    stack: ["Python", "Scapy", "Wireshark", "TCP/UDP/ICMP/DNS"],
    features: [
      "Source/destination IP & protocol extraction",
      "TCP, UDP, ICMP, DNS traffic analysis",
      "Wireshark integration for validation",
    ],
    icon: createFaIcon(faNetworkWired),
    color: "from-[#00F5FF] to-[#3b82f6]",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80",
    live: "#",
    github: PROFILE.github,
    categories: ["Cybersecurity"],
  },
  {
    title: "Log Analysis & Security Monitoring",
    date: "Jan 2026",
    desc: "Python log monitoring system analyzing Windows & Linux logs for suspicious activities and real-time alerting.",
    stack: ["Python", "Regex", "Windows Logs", "Linux Logs"],
    features: [
      "Rule-based brute-force & failed-login detection",
      "Real-time alerts & summary reports",
      "Regex-driven accuracy improvements",
    ],
    icon: createFaIcon(faMagnifyingGlass),
    color: "from-[#8B5CF6] to-[#EC4899]",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
    live: "#",
    github: PROFILE.github,
    categories: ["Cybersecurity", "SIEM"],
  },
  {
    title: "Research: AI-Driven IDS",
    date: "Ongoing",
    desc: "Research paper on an AI-driven Intrusion Detection System for detecting zero-day phishing attacks using deep learning.",
    stack: ["Deep Learning", "NLP", "Phishing Detection", "Python"],
    features: [
      "Zero-day phishing classifier",
      "Custom feature engineering pipeline",
      "Evaluation across benchmark datasets",
    ],
    icon: createFaIcon(faBookOpen),
    color: "from-emerald-400 to-[#00F5FF]",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&q=80",
    live: "#",
    github: PROFILE.github,
    categories: ["AI/ML", "Cybersecurity"],
  },
];
