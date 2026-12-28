import type { Project } from "../../types/portfolio.ts";

export const hrManagement: Project = {
  id: "hr-management-platform",
  title: "HR Management Platform",
  context: "IFCG Public Company Limited",
  role: "Frontend Developer Intern",
  period: "Jun 2026 – Jul 2026",
  summary:
    "An internal HR platform for managing employee records, role assignments, and administrative forms.",
  tags: ["React", "TypeScript", "REST APIs", "React Hook Form", "Zod"],
  overview:
    "Administrators work with seven sections of an employee record, from profile and leave information to documents and role assignments. The interface needs to show which actions are available and whether employee data loaded successfully.",
  contribution:
    "During my frontend internship at IFCG, I built shared forms, tables, and dialogs and connected them to the employee and role management APIs. I handled validation and used a shared hook to manage data requests.",
  features: [
    {
      title: "Employee records",
      detail:
        "Shared components cover profiles, leave, salary, documents, tax, roles, and history.",
    },
    {
      title: "Editing permissions",
      detail:
        "The interface shows administrative controls based on the signed-in user’s role.",
    },
    {
      title: "Form validation",
      detail: "React Hook Form and Zod check input before submission.",
    },
  ],
  stack: [
    { layer: "Frontend", technology: "React, TypeScript" },
    { layer: "Forms", technology: "React Hook Form, Zod" },
    { layer: "Integration", technology: "REST APIs" },
  ],
  decisions: [
    {
      title: "Share employee data across screens",
      detail:
        "I cached employee data and reused requests that were already in progress. When two screens needed the same record, they could share one response.",
    },
    {
      title: "Distinguish an empty record from a failed request",
      detail:
        "I used a shared React hook to handle loading, empty results, errors, and revalidation. Each screen could distinguish missing data from an API request that had failed.",
    },
    {
      title: "Keep permission checks on the server",
      detail:
        "I limited editing controls for profiles, roles, and status changes to administrators. The backend checked permissions independently of the interface.",
    },
  ],
};
