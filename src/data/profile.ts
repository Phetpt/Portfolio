import type { CandidateProfile } from "@/types/portfolio";

export const candidateProfile: CandidateProfile = {
  name: "Pongpat Theramongkol",
  title: "Full-Stack Software Engineer",
  tagline: "I build web applications that make everyday work easier.",
  status: "Open to opportunities",
  email: "pongpat.thera@gmail.com",
  github: "https://github.com/Phetpt",
  linkedin: "https://www.linkedin.com/in/pongpat-theramongkol/",
  location: "Bangkok, Thailand",
  bio: "I'm a full-stack software engineer focused on building scalable applications, designing maintainable systems, and creating intuitive user experiences.",
  targetRoles: ["Software Engineer", "Full-Stack Engineer"],
  specializations: [
    "Full-Stack Application Architecture",
    "API Design & Systems Integration",
    "Database Architecture & Data Modeling",
    "Application Security & Authentication",
    "Software Quality & System Reliability",
  ],
};

export const resume = {
  href: `${import.meta.env.BASE_URL}resume.pdf`,
  filename: "Pongpat_Theramongkol_Resume.pdf",
};

export const coreFocusAreas = [
  {
    icon: "Layers",
    title: "Frontend development",
    description:
      "I built reusable React components for employee records, role assignments, and administrative forms.",
  },
  {
    icon: "Server",
    title: "Backend development",
    description:
      "I built REST APIs with Java and Spring Boot, separating request handling, business logic, and database access.",
  },
  {
    icon: "Smartphone",
    title: "Mobile development",
    description:
      "I built React Native screens for browsing courses and tracking learning progress through a shared API layer.",
  },
  {
    icon: "Zap",
    title: "Data fetching & caching",
    description:
      "I cached responses and deduplicated requests so screens could share employee data without making redundant API calls.",
  },
] as const;
