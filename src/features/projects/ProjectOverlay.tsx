import { caseStudy } from "@/data/projects";
import { useProjects } from "@/hooks/useProjects";
import { ProjectDialog } from "./ProjectDialog";
export function ProjectOverlay() {
  const { selectedId, closeProject } = useProjects();
  const selected = caseStudy.find((project) => project.id === selectedId);
  return selected ? (
    <ProjectDialog project={selected} onClose={closeProject} />
  ) : null;
}
