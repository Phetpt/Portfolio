import type { ExperienceItem } from "@/types/portfolio";

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Frontend Developer Intern",
    company: "IFCG Public Company Limited",
    location: "Bangkok, Thailand / On-site",
    period: "Jun 2026 – Jul 2026",
    summary:
      "I worked on an internal HR platform, building tools for administrators to review and update employee records.",
    bullets: [
      "Built reusable React forms, tables, dialogs, and navigation for seven sections of the employee record.",
      "Integrated authentication, employee records, and role management APIs through a custom hook that handled loading, empty results, errors, and revalidation.",
      "Validated forms with React Hook Form and Zod. I limited editing controls to administrators while the backend enforced permissions.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "REST APIs",
      "React Hook Form",
      "Zod",
    ],
  },
  {
    id: "edu-1",
    role: "Master of Science in Software Engineering",
    company: "Chulalongkorn University",
    location: "Bangkok, Thailand",
    period: "Jan 2026 – Present",
    summary:
      "Pursuing a Master of Science in Software Engineering, advancing expertise in software design, development methodologies, software evolution, and maintainability, with an emphasis on engineering principles for building reliable and sustainable software systems.",
    bullets: [
      "Studying software design and development principles for building reliable, maintainable software systems.",

      "Exploring software evolution and maintenance strategies to support sustainable application development.",

      "Strengthening knowledge of software engineering methodologies, architectural thinking, and systematic problem-solving.",
    ],
    technologies: [
      "Software Engineering",
      "Software Design",
      "Software Development",
      "Software Evolution",
      "Software Maintenance",
    ],
  },
  {
    id: "exp-2",
    role: "Research Intern",
    company: "Petroleum and Energy Institute of Thailand (PTIT)",
    location: "Thailand",
    period: "Apr 2023 – Jun 2023",
    summary:
      "I researched carbon credits and corporate carbon footprints and prepared data visualizations for presentations to five stakeholders.",
    bullets: [
      "Designed a monitoring plan specifying the number and placement of carbon sensors.",
      "Assessed four factories on site and proposed ways to reduce emissions.",
    ],
    technologies: [
      "Data Analysis",
      "Technical Research",
      "Technical Documentation",
      "Environmental Data",
      "Process Analysis",
    ],
  },
  {
    id: "edu-2",
    role: "Bachelor of Engineering in Industrial Engineering",
    company: "Kasetsart University",
    location: "Bangkok, Thailand",
    period: "Jul 2020 – Apr 2024",
    summary:
      "Earned a Bachelor of Engineering in Industrial Engineering, establishing a foundation in systems analysis, mathematical modeling, computational problem-solving, and process optimization through engineering methodologies and quantitative approaches.",
    bullets: [
      "Studied operations research, simulation, systems engineering, and applied mathematics to analyze and optimize complex processes.",

      "Developed foundational programming and computational problem-solving skills through computer applications and programming coursework.",

      "Participated in organizing university orientation activities, collaborating with student teams on planning and coordination.",
    ],
    technologies: [
      "Industrial Engineering",
      "Systems Engineering",
      "Operations Research",
      "Simulation",
      "Applied Mathematics",
      "Programming Fundamentals",
    ],
  },
];
