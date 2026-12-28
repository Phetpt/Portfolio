import { Container } from "@/components/common/Container";
import { Layers } from "lucide-react";
import { projects } from "@/data/projects";
import { ComingSoonCard } from "./ComingSoonCard";
import { getMissingColumns } from "./projectGrid";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "@/components/common/SectionHeader";

const comingSoon = [
  "A new project will be featured here soon.",
  "More projects and technical work will be shared here.",
];

export function Projects() {
  const tablet = getMissingColumns(projects, 2);
  const desktop = getMissingColumns(projects, 3);
  return (
    <section id="projects" className="section-spacing relative">
      <Container>
        <SectionHeader
          tag="Portfolio"
          tagIcon={<Layers size={14} />}
          title="Selected Projects"
          subtitle="A market booking system, an internal HR platform, and a mobile learning app."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          {comingSoon
            .slice(0, Math.max(tablet, desktop))
            .map((description, i) => (
              <ComingSoonCard
                key={description}
                description={description}
                tablet={i < tablet}
                desktop={i < desktop}
              />
            ))}
        </div>
      </Container>
    </section>
  );
}
