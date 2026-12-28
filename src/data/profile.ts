import type { CandidateProfile } from "@/types/portfolio";

export const candidateProfile: CandidateProfile = {
  name: "Pongpat Theramongkol",
  title: "Full-Stack Software Engineer",
  tagline: "I build web applications that make everyday work easier.",
  status: "Available for software engineering opportunities",
  email: "pongpat.thera@gmail.com",
  github: "https://github.com/Phetpt",
  linkedin: "https://www.linkedin.com/in/pongpat-theramongkol/",
  location: "Bangkok, Thailand",
  bio: "I’m pursuing an M.Sc. in Software Engineering at Chulalongkorn University. My projects range from managing employee records to helping learners track their progress.",
  targetRoles: ["Software Engineer", "Full-Stack Engineer"],
  targetCompanies: ["Google", "Microsoft", "IBM"],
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
