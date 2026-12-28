import { useContext } from "react";
import { ProjectContext } from "@/context/ProjectContext";
export function useProjects() {
  const value = useContext(ProjectContext);
  if (!value) throw new Error("useProjects requires ProjectProvider");
  return value;
}
