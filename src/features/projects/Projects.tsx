import { caseStudy } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "@/Components/common/SectionHeader";
import { useProjects } from "@/context/ProjectContext";
export function Projects() {
  const { openProject } = useProjects();
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeader title="Projects" />

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {caseStudy.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpen={openProject}
          />
        ))}
      </div>
    </section>
  );
}
