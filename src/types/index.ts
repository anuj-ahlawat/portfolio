import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface Profile {
  name: string;
  handle: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  leetcode: string;
  resume: string;
  tagline: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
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
}

export interface Project {
  title: string;
  date: string;
  desc: string;
  stack: string[];
  features: string[];
  icon: LucideIcon;
  color: string;
  image: string;
  live: string;
  github: string;
}

export interface Certification {
  name: string;
  org: string;
  color: string;
  icon: LucideIcon;
}

export interface AchievementHighlight {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface SocialLink {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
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
}

export interface CounterProps {
  to: number;
  suffix?: string;
  label: string;
  icon: LucideIcon;
  color: string;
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
  icon: LucideIcon;
  title: string;
  desc: string;
  color: "cyan" | "purple" | "pink";
}
