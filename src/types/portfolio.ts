interface ProjectHighlight {
  icon: "calendar" | "permissions" | "ticket" | "bookings";
  title: string;
  detail: string;
}

export interface Project {
  featured?: boolean;
  highlights?: ProjectHighlight[];
  id: string;
  title: string;
  context: string;
  role: string;
  period?: string;
  summary: string;
  tags: string[];
  contribution: string;
  overview: string;
  features: { title: string; detail: string }[];
  stack: { layer: string; technology: string }[];
  decisions?: { title: string; detail: string }[];
  flow?: { title: string; steps: string[] };
  architecture?: { title: string; detail: string }[];
  screenshots?: { src: string; alt: string; caption: string }[];
  isCurrentSite?: boolean;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  teamSize?: string;
  summary: string;
  bullets: string[];
  technologies: string[];
}

export interface TechSkill {
  name: string;
  icon?: string;
}

export interface TechCategory {
  title: string;
  skills: TechSkill[];
}

export interface CandidateProfile {
  name: string;
  title: string;
  tagline: string;
  status: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  bio: string;
  targetRoles: string[];
  specializations: string[];
}
