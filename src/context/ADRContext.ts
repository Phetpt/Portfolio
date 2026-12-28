import { createContext } from "react";
export const ADRContext = createContext<{
  selectedADRId: string | null;
  selectADR: (id: string) => void;
} | null>(null);
