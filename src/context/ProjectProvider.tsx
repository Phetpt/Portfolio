import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { caseStudy } from "@/data/projects";
import { readProjectId, projectUrl } from "@/utils/projectUrl";
import { ProjectContext } from "@/context/ProjectContext";

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [selectedId, setSelectedId] = useState<string | null>(readProjectId);

  useEffect(() => {
    const sync = () => setSelectedId(readProjectId());

    window.addEventListener("popstate", sync);

    return () => window.removeEventListener("popstate", sync);
  }, []);

  function openProject(id: string) {
    if (
      !caseStudy.some((project) => project.id === id) ||
      id === readProjectId()
    ) {
      return;
    }

    window.history.pushState(
      {
        ...window.history.state,
        portfolioProject: true,
      },
      "",
      projectUrl(id),
    );

    setSelectedId(id);
  }

  function closeProject() {
    if (window.history.state?.portfolioProject) {
      window.history.back();
      return;
    }

    window.history.replaceState(
      window.history.state,
      "",
      projectUrl(null),
    );

    setSelectedId(null);
  }

  return (
    <ProjectContext.Provider
      value={{ selectedId, openProject, closeProject }}
    >
      {children}
    </ProjectContext.Provider>
  );
}