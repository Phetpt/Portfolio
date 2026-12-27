import { caseStudy } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "@/Components/common/SectionHeader";
import { useState, useEffect } from "react";
import { ProjectDialog } from "./ProjectDialog";
import { readProjectId, projectUrl } from "@/utils/projectUrl";

export function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(readProjectId);

  function openProject(id: string) {
    if (id === readProjectId()) return;
    window.history.pushState(window.history.state, "", projectUrl(id));
    setSelectedId(id);
  }

  function closeProject() {
    window.history.pushState(window.history.state, "", projectUrl(null));
    setSelectedId(null);
  }

  const selected = caseStudy.find((project) => project.id == selectedId);

  useEffect(() => {
    const sync = () => setSelectedId(readProjectId());
    window.addEventListener("popstate", sync);

    return () => window.removeEventListener("popstate", sync);
  }, []);

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeader title="Projects" />

      <div className="mt-6 gap-6 grid md:grid-cols-2">
        {caseStudy.map((caseStudy) => (
          <ProjectCard
            key={caseStudy.id}
            project={caseStudy}
            onOpen={openProject}
          />
        ))}
      </div>
      {selected && <ProjectDialog project={selected} onClose={closeProject} />}
    </section>
  );
}
