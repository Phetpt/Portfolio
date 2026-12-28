import type { Project } from "@/types/portfolio";
export function getMissingColumns(projects: Project[], columns: 2 | 3) {
  let used = 0;
  for (const project of projects) {
    const span = project.featured ? 2 : 1;
    if (used + span > columns) used = 0;
    used = (used + span) % columns;
  }
  return used ? columns - used : 0;
}
