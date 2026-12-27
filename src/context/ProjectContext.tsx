import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { caseStudy } from "@/data/projects";
import { readProjectId, projectUrl } from "@/utils/projectUrl";
const ProjectContext = createContext<{
  selectedId: string | null;
  openProject: (id: string) => void;
  closeProject: () => void;
} | null>(null);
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
    )
      return;
    history.pushState(history.state, "", projectUrl(id));
    setSelectedId(id);
  }
  function closeProject() {
    history.pushState(history.state, "", projectUrl(null));
    setSelectedId(null);
  }
  return (
    <ProjectContext.Provider value={{ selectedId, openProject, closeProject }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjects() {
  const value = useContext(ProjectContext);
  if (!value) throw new Error("useProjects requires ProjectProvider");
  return value;
}
