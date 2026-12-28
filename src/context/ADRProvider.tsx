import { useState } from "react";
import type { ReactNode } from "react";
import { ADRContext } from "./ADRContext";
import { adrsList } from "@/data/adrs";
export function ADRProvider({ children }: { children: ReactNode }) {
  const [selectedADRId, select] = useState<string | null>(null);
  const selectADR = (id: string) => {
    if (adrsList.some((adr) => adr.id === id)) select(id);
  };
  return (
    <ADRContext.Provider value={{ selectedADRId, selectADR }}>
      {children}
    </ADRContext.Provider>
  );
}
