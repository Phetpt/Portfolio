import { createContext } from "react";
import type { Theme } from "@/utils/theme";
export const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
} | null>(null);
