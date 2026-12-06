import {
  faBookOpen,
  faCodeBranch,
  faEnvelopeOpenText,
  faMagnifyingGlass,
  faNetworkWired,
  faShieldHalved,
  faUserShield,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";

import { createFaIcon } from "@/components/common/fa-icon";
import { PROFILE } from "@/constants/profile";
import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    title: "MailTrace AI: Email Forensics & Phishing Investigation Platform",
    date: "Sep 2026",
    desc: "Evidence-backed email investigation platform (built for SIH problem statement 26106) that analyzes EML/CSV files and exports case reports.",
    stack: ["FastAPI", "Next.js", "MongoDB", "Celery", "Redis", "Python"],
    features: [
      "SPF, DKIM and DMARC authentication analysis, with threat-intel enrichment via VirusTotal, AbuseIPDB and IPinfo",
      "SHA-256 evidence hashing and chain-of-custody tracking",
      "ML models achieving 99.23% accuracy and 95.54% macro-F1 on held-out test data",
    ],
    icon: createFaIcon(faEnvelopeOpenText),
    color: "from-[#00F5FF] to-[#8B5CF6]",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&q=80",
    live: "#",
    github: "https://github.com/anuj-ahlawat/MailTrace-AI",
    categories: ["Cybersecurity", "AI/ML", "Full Stack"],
    architecture: {
      overview:
        "Asynchronous forensic pipeline separating EML/CSV parsing, external threat-intel enrichment, and ML phishing scoring from the interactive Next.js investigation console.",
      designDecisions: [
        "Offload VirusTotal, AbuseIPDB, and IPinfo lookups plus ML inference to Celery + Redis workers so investigator API requests stay non-blocking.",
        "Persist parsed headers, IOCs, and case reports in MongoDB to accommodate varied email structures and forensic attachments.",
      ],
      securityControls: [
        "SHA-256 evidence hashing at ingestion with chain-of-custody tracking before case report export.",
        "SPF, DKIM, and DMARC authentication verification paired with ML models (99.23% accuracy, 95.54% macro-F1).",
      ],
      tradeOffs: [
        "Worker-queue architecture introduces Redis/Celery operational overhead compared to synchronous FastAPI handlers, enabling reliable retries under external API rate limits.",
      ],
    },
  },
  {
    title: "Automated DevSecOps CI/CD Security Pipeline",
    date: "Apr 2026",
    desc: "GitHub Actions pipeline embedding automated security scanning into CI/CD for an intentionally vulnerable OWASP Juice Shop app.",
    stack: ["GitHub Actions", "Semgrep", "TruffleHog", "Trivy", "Docker"],
    features: [
      "Semgrep SAST (OWASP Top 10 + custom JavaScript rules) and TruffleHog secret detection across Git history",
      "Trivy scanning of dependencies, infrastructure configuration and Docker images",
      "Automated Docker builds and JSON reports published as workflow artifacts for triage",
    ],
    icon: createFaIcon(faCodeBranch),
    color: "from-emerald-400 to-[#00F5FF]",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&q=80",
    live: "#",
    github: "https://github.com/anuj-ahlawat/automated-devsecops-security-pipeline",
    categories: ["DevSecOps", "Cybersecurity", "Cloud"],
    architecture: {
      overview:
        "Multi-stage GitHub Actions CI/CD security pipeline running SAST, Git-history secret detection, and container/dependency vulnerability scanning.",
      designDecisions: [
        "Consolidate Semgrep, TruffleHog, and Trivy outputs into structured JSON workflow artifacts for consistent triage per commit.",
        "Validate rule coverage against an intentionally vulnerable OWASP Juice Shop baseline.",
      ],
      securityControls: [
        "Semgrep SAST (OWASP Top 10 + custom JavaScript rules) combined with TruffleHog scanning across full Git history.",
        "Trivy audits covering application dependencies, infrastructure configuration, and built Docker images.",
      ],
      tradeOffs: [
        "Full Git-history and image scanning increases CI runtime, traded off for surfacing leaked secrets and vulnerable base layers prior to deployment.",
      ],
    },
  },
  {
    title: "AWS IAM Misconfiguration Scanner & Slack Alert Bot",
    date: "Mar 2026",
    desc: "Python tool that audits AWS IAM configurations and alerts on security misconfigurations.",
    stack: ["Python", "Boto3", "AWS IAM", "Slack Webhooks", "Unittest"],
    features: [
      "Detects IAM users without MFA and active access keys older than 90 days",
      "Classifies findings as HIGH/MEDIUM and sends alerts through Slack Incoming Webhooks",
      "Read-only permissions, with unit tests covering the detection logic",
    ],
    icon: createFaIcon(faUserShield),
    color: "from-[#00F5FF] to-[#3b82f6]",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80",
    live: "#",
    github: "https://github.com/anuj-ahlawat/AWS-IAM-Security-Scanner",
    categories: ["Cloud", "Cybersecurity"],
    architecture: {
      overview:
        "Stateless Python/Boto3 cloud posture scanner auditing AWS IAM identities and routing severity-classified alerts to Slack.",
      designDecisions: [
        "Decouple IAM inspection logic from Slack webhook delivery and cover detection paths with Python unittest suites.",
        "Emit structured HIGH/MEDIUM findings directly to Slack Incoming Webhooks without requiring a database.",
      ],
      securityControls: [
        "Operates strictly with read-only IAM permissions (least privilege) so audits cannot alter account state.",
        "Detects IAM users missing MFA and active access keys older than 90 days.",
      ],
      tradeOffs: [
        "Stateless execution keeps setup minimal, while delegating long-term finding history to downstream SIEM or log retention.",
      ],
    },
  },
  {
    title: "AI-Powered SIEM Threat Detection",
    date: "Feb 2026",
    desc: "Full-stack mini SIEM/SOC platform that ingests security logs, runs hybrid threat detection and generates alerts, using ML trained on CICIDS2017.",
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "scikit-learn", "Recharts"],
    features: [
      "Hybrid detection: rules, signatures, threat intelligence, event correlation and Isolation Forest anomaly detection",
      "SOC dashboard for real-time monitoring, alert triage and log exploration",
      "AI SOC assistant (Groq) that explains attacks and suggests mitigation steps",
    ],
    icon: createFaIcon(faShieldHalved),
    color: "from-[#EC4899] to-[#8B5CF6]",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&q=80",
    live: "#",
    github: "https://github.com/anuj-ahlawat/AI-SIEM",
    categories: ["SIEM", "AI/ML", "Cybersecurity"],
    architecture: {
      overview:
        "Full-stack mini SIEM/SOC platform pairing FastAPI ingestion and hybrid detection (rules, threat intel, Isolation Forest) with a Next.js + Recharts SOC UI.",
      designDecisions: [
        "Separate FastAPI ingestion and scikit-learn scoring (trained on CICIDS2017) from the TypeScript/Next.js dashboard for responsive real-time log exploration.",
        "Integrate Groq-powered AI SOC assistance to summarize attack context and suggest mitigation steps during triage.",
      ],
      securityControls: [
        "Layered detection combining deterministic signatures, threat-intel lookups, event correlation, and Isolation Forest anomaly scoring.",
        "Centralized alert triage workflow reducing manual log-correlation overhead.",
      ],
      tradeOffs: [
        "External Groq inference enriches analyst explanations without placing an LLM dependency on the core real-time detection path.",
      ],
    },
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
    architecture: {
      overview:
        "Python/Scapy network traffic capture and protocol dissection tool cross-checked against Wireshark captures.",
      designDecisions: [
        "Build modular protocol parsers for TCP, UDP, ICMP, and DNS traffic with clean IP/port extraction.",
        "Cross-validate parsed packet fields directly against Wireshark output for accuracy.",
      ],
      securityControls: [
        "Provides packet-level visibility for investigating suspicious connections and protocol anomalies.",
        "Operates in passive inspection mode to avoid introducing inline forwarding risk.",
      ],
      tradeOffs: [
        "Python/Scapy prioritizes rapid protocol extensibility and clarity over kernel-level C/eBPF line-rate capture speed.",
      ],
    },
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
    architecture: {
      overview:
        "Cross-platform Python log monitoring tool parsing Windows and Linux authentication events for brute-force activity.",
      designDecisions: [
        "Normalize varied Windows and Linux log formats using refined Regex patterns prior to rule evaluation.",
        "Generate real-time alerts and summary reports directly from host log streams.",
      ],
      securityControls: [
        "Rule-based detection targeting repeated failed-login and brute-force patterns.",
        "Curated Regex extraction reduces missed events on non-uniform log entries.",
      ],
      tradeOffs: [
        "Lightweight single-host log parsing deploys rapidly without SIEM agent overhead, at the cost of centralized multi-host correlation.",
      ],
    },
  },
  {
    title: "Intellimeet: AI Video Meeting Platform",
    date: "Apr 2025",
    desc: "AI-powered video meeting platform for scheduling, joining and managing meetings, with recordings and AI summaries.",
    stack: ["Next.js 14", "React", "TypeScript", "Stream Video SDK", "Clerk", "Tailwind CSS"],
    features: [
      "Instant, scheduled and personal meeting rooms with invite links and a calendar view",
      "Recordings, live captions and in-meeting chat",
      "AI-generated summaries of meeting recordings",
    ],
    icon: createFaIcon(faVideo),
    color: "from-[#8B5CF6] to-[#EC4899]",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
    live: "#",
    github: "https://github.com/anuj-ahlawat/Intellimeet_updated",
    categories: ["Full Stack", "AI/ML"],
    architecture: {
      overview:
        "Real-time video meeting platform combining Next.js 14 App Router, Clerk authentication, and Stream Video SDK with recording summaries.",
      designDecisions: [
        "Offload real-time WebRTC media, live captions, and in-meeting chat to Stream Video SDK while managing scheduling and calendar views in Next.js.",
        "Separate instant, scheduled, and personal room flows behind Clerk-authenticated routes.",
      ],
      securityControls: [
        "Clerk session authentication and signed media tokens gating room creation and join flows.",
        "Scoped invite links and authenticated access checks for recordings and room controls.",
      ],
      tradeOffs: [
        "Managed Stream Video and Clerk services accelerate delivery and media reliability while introducing third-party service coupling.",
      ],
    },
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
    architecture: {
      overview:
        "Deep learning and NLP research pipeline focused on detecting zero-day phishing attacks beyond static signature lists.",
      designDecisions: [
        "Build a custom Python feature-engineering pipeline combining lexical, structural, and NLP representations.",
        "Benchmark detection performance across established evaluation datasets for generalization.",
      ],
      securityControls: [
        "Designed to catch unseen zero-day phishing campaigns that evade blocklists and heuristic rules.",
        "Out-of-sample benchmark validation helps surface dataset bias and overfitting.",
      ],
      tradeOffs: [
        "Deep learning models improve zero-day generalization over rule-based filters, with higher training compute and lower explainability.",
      ],
    },
  },
];
