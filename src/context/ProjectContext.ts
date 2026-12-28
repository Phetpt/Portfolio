import { createContext } from "react";

export const ProjectContext = createContext<{
  selectedId: string | null;
  openProject: (id: string) => void;
  closeProject: () => void;
} | null>(null);
