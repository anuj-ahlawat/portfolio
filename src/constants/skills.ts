import {
  faCode,
  faDatabase,
  faShieldHalved,
  faBrain,
  faWrench,
  faTerminal,
  faLock,
} from "@fortawesome/free-solid-svg-icons";
import {
  faPython,
  faReact,
  faGitAlt,
  faLinux,
  faAws,
} from "@fortawesome/free-brands-svg-icons";

import { createFaIcon } from "@/components/common/fa-icon";
import type { SkillGroup } from "@/types";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    icon: createFaIcon(faCode),
    color: "from-[#00F5FF] to-[#3b82f6]",
    items: ["Python", "JavaScript", "TypeScript", "C++", "C", "Java", "Bash", "SQL"],
  },
  {
    title: "Frontend",
    icon: createFaIcon(faReact),
    color: "from-[#8B5CF6] to-[#EC4899]",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3", "Recharts"],
  },
  {
    title: "Backend",
    icon: createFaIcon(faTerminal),
    color: "from-[#EC4899] to-red-500",
    items: ["Node.js", "FastAPI", "Flask", "REST APIs", "JWT", "WebSockets", "Celery", "Redis", "Socket.io"],
  },
  {
    title: "Cloud & DevOps",
    icon: createFaIcon(faAws),
    color: "from-orange-400 to-yellow-500",
    items: ["AWS (EC2, S3, Lambda)", "AWS IAM", "Boto3", "Docker", "CI/CD", "DevSecOps", "GitHub Actions", "Vercel", "Linux"],
  },
  {
    title: "Data Engineering",
    icon: createFaIcon(faPython),
    color: "from-[#00F5FF] to-emerald-400",
    items: ["Apache Spark", "PySpark", "Pandas", "NumPy", "ETL Pipelines", "Geolocation APIs"],
  },
  {
    title: "Databases",
    icon: createFaIcon(faDatabase),
    color: "from-emerald-400 to-teal-500",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "SQLite"],
  },
  {
    title: "Cybersecurity",
    icon: createFaIcon(faShieldHalved),
    color: "from-[#EC4899] to-red-500",
    items: [
      "VAPT",
      "Web & API Security",
      "OWASP Top 10",
      "Vulnerability Reporting",
      "CVSS Scoring",
      "Incident Response",
      "Log Analysis",
      "Threat Detection",
      "MITRE ATT&CK",
      "TCP/IP & DNS",
    ],
  },
  {
    title: "AI/ML",
    icon: createFaIcon(faBrain),
    color: "from-[#8B5CF6] to-[#EC4899]",
    items: [
      "Machine Learning",
      "Generative AI",
      "LLMs",
      "OWASP Top 10 for LLMs",
      "Prompt Injection",
      "Jailbreaking & Evasion",
      "Data Poisoning",
      "Secure Prompt Engineering",
      "LLM Anomaly Detection",
      "Isolation Forest",
      "scikit-learn",
    ],
  },
  {
    title: "Security Tools",
    icon: createFaIcon(faWrench),
    color: "from-sky-400 to-[#00F5FF]",
    items: ["Burp Suite", "Nmap", "Metasploit", "Wireshark", "Wazuh", "Splunk", "Sysmon", "sqlmap", "Nikto", "Gobuster", "OpenVAS", "Semgrep", "Trivy", "TruffleHog", "Kali Linux"],
  },
  {
    title: "Networking & OS",
    icon: createFaIcon(faLinux),
    color: "from-[#00F5FF] to-[#8B5CF6]",
    items: ["TCP/IP", "DNS", "HTTP/S", "SSH", "VPN", "Firewall", "Kali Linux", "Ubuntu", "Windows Server"],
  },
  {
    title: "Version Control",
    icon: createFaIcon(faGitAlt),
    color: "from-orange-500 to-red-500",
    items: ["Git", "GitHub", "GitLab", "GitHub Actions"],
  },
  {
    title: "Auth & Security",
    icon: createFaIcon(faLock),
    color: "from-[#8B5CF6] to-purple-700",
    items: ["JWT", "OAuth 2.0", "HTTPS/TLS", "Cookie Security", "CORS", "CSP", "Rate Limiting"],
  },
];
