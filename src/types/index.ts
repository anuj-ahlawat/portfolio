import type { ComponentType, ReactNode } from "react";

import type { FaIconProps } from "@/components/common/fa-icon";

export interface Profile {
  name: string;
  handle: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  leetcode: string;
  tryhackme?: string;
  hackthebox?: string;
  codolio?: string;
  resume: string;
  tagline: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  icon: ComponentType<FaIconProps>;
  color: string;
  items: string[];
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  color: string;
  items: string[];
  technologies: string[];
}

export type ProjectCategory = "Cybersecurity" | "AI/ML" | "Full Stack" | "Cloud" | "SIEM" | "DevSecOps";

export interface ProjectArchitecture {
  overview: string;
  designDecisions: string[];
  securityControls: string[];
  tradeOffs: string[];
}

export interface Project {
  title: string;
  date: string;
  desc: string;
  stack: string[];
  features: string[];
  icon: ComponentType<FaIconProps>;
  color: string;
  image: string;
  live: string;
  github: string;
  categories: ProjectCategory[];
  architecture?: ProjectArchitecture;
}

export interface Certification {
  name: string;
  org: string;
  color: string;
  icon: ComponentType<FaIconProps>;
  date?: string;
  credential?: string;
}

export interface AchievementHighlight {
  icon: ComponentType<FaIconProps>;
  title: string;
  desc: string;
}

export interface SocialLink {
  icon: ComponentType<FaIconProps>;
  label: string;
  value: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SectionHeaderProps {
  tag: string;
  title: ReactNode;
  sub?: string;
}

export interface SkillCardProps {
  group: SkillGroup;
  index: number;
}

export interface ProjectCardProps {
  project: Project;
  index: number;
  onInspectArchitecture?: (project: Project) => void;
}

export interface CounterProps {
  to: number;
  suffix?: string;
  label: string;
  icon: ComponentType<FaIconProps>;
  color: string;
  decimals?: number;
}

export interface TypingTextProps {
  phrases: string[];
}

export interface ParticlesProps {
  count?: number;
}

export interface LoadingScreenProps {
  onDone: () => void;
}

export interface AboutCard {
  icon: ComponentType<FaIconProps>;
  title: string;
  desc: string;
  color: "cyan" | "purple" | "pink";
}
