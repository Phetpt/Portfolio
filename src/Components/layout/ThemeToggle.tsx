import Button from "../common/Button";
import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button aria-pressed={theme === "dark"} onClick={toggleTheme}>
      Dark Mode
    </Button>
  );
}
