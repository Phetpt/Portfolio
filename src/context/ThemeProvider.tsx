import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  readTheme,
  readSavedTheme,
  saveTheme,
  systemTheme,
} from "@/utils/theme";
import type { Theme } from "@/utils/theme";
import { ThemeContext } from "./ThemeContext";
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, updateTheme] = useState(readTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .getElementById("theme-color-meta")
      ?.setAttribute("content", theme === "light" ? "#f9fafc" : "#000000");
  }, [theme]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const sync = () => {
      if (!readSavedTheme()) updateTheme(systemTheme());
    };
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  function setTheme(next: Theme) {
    saveTheme(next);
    updateTheme(next);
  }
  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
