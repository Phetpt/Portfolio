import { useContext } from "react";
import { ADRContext } from "@/context/ADRContext";
export function useADR() {
  const value = useContext(ADRContext);
  if (!value) throw new Error("useADR requires ADRProvider");
  return value;
}
