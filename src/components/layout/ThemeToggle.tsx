import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex items-center justify-center w-8 h-8 rounded-lg border border-line bg-surface text-ink-2 hover:text-cream hover:border-cream/50 transition-colors cursor-pointer"
      aria-label={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
      title={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
    >
      {theme === "dark" ? (
        <Moon size={15} className="transition-transform duration-200" />
      ) : (
        <Sun
          size={15}
          className="transition-transform duration-200 text-amber-500"
        />
      )}
    </button>
  );
}
