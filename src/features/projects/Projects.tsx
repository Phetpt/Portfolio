import { Layers } from "lucide-react";
import { caseStudy } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "@/Components/common/SectionHeader";
import { useProjects } from "@/hooks/useProjects";
export function Projects() {
  const { openProject } = useProjects();
  return (
    <section id="projects" className="py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Selected Work"
          tagIcon={<Layers size={14} />}
          title="Project Case Studies"
          gradientWord="Case Studies"
          subtitle="How I built employee administration tools and a mobile learning app, from interface design to data handling."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudy.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={openProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
