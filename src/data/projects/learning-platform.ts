import type { Project } from "../../types/portfolio.ts";

export const learningPlatform: Project = {
  id: "learning-platform",
  title: "Learning Management Platform",
  context: "Academic project",
  role: "Mobile Frontend Developer",
  period: "Feb 2026 – Apr 2026",
  summary:
    "A mobile learning app that helps students find courses and track their progress through lessons.",
  tags: ["React Native", "TypeScript", "Expo", "REST APIs"],
  overview:
    "Students use the mobile app to browse courses, review lessons, and pick up where they left off. The app retrieves saved progress when students return to a course.",
  contribution:
    "I worked in a team of five. We designed the system architecture and relational schema together for courses, enrollments, payments, and lesson progress. I built the mobile course and progress screens and integrated them with authenticated APIs.",
  features: [
    {
      title: "Course browsing",
      detail:
        "Reusable course cards lead to detail screens with the available lessons.",
    },
    {
      title: "Lesson progress",
      detail:
        "Students can mark lessons complete, resume a course, or reset their progress.",
    },
    {
      title: "Request feedback",
      detail:
        "The app shows loading and error states while fetching course data.",
    },
  ],
  stack: [
    { layer: "Mobile", technology: "React Native, Expo" },
    { layer: "Language", technology: "TypeScript" },
    { layer: "Integration", technology: "REST APIs" },
  ],
  decisions: [
    {
      title: "Display the saved progress",
      detail:
        "After a student marked a lesson complete or reset their progress, I refreshed the course data from the API. This added a request but kept the screen in sync with the saved record.",
    },
  ],
};
