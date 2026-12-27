import { Search } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/Components/common/Button";
import { Modal } from "@/Components/common/Modal";
import { navigation } from "@/data/navigation";
import { useTheme } from "@/context/ThemeContext";

import { caseStudy } from "@/data/projects";
import { useProjects } from "@/context/ProjectContext";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { toggleTheme } = useTheme();
  const { openProject } = useProjects();
  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target?.closest('input, textarea, select, [contenteditable="true"]') ||
        document.querySelector("dialog[open]")
      )
        return;
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        !event.repeat
      ) {
        event.preventDefault();
        setQuery("");
        setActive(0);
        setOpen(true);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const frame = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );
  const commands = [
    ...navigation.map((item) => ({
      id: item.id,
      label: `Go to ${item.label}`,
      run: () => {
        const target = document.getElementById(item.id);
        if (target) {
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
          target.scrollIntoView();
        }
      },
    })),
    { id: "theme", label: "Toggle theme", run: toggleTheme },
    ...caseStudy.map((project) => ({
      id: `project:${project.id}`,
      label: `Open project ${project.title}`,
      run: () => openProject(project.id),
    })),
  ];
  const filtered = commands.filter((command) =>
    command.label
      .toLocaleLowerCase()
      .includes(query.trim().toLocaleLowerCase()),
  );
  useEffect(() => {
    if (open)
      document
        .getElementById(`command-${active}`)
        ?.scrollIntoView({ block: "nearest" });
  }, [active, open]);
  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length)
        setActive(
          (index) =>
            (index + (event.key === "ArrowDown" ? 1 : -1) + filtered.length) %
            filtered.length,
        );
    }
    if (event.key === "Enter" && filtered[active]) {
      event.preventDefault();
      run(filtered[active].run);
    }
  }
  function run(action: () => void) {
    setOpen(false);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      action();
    });
  }
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setQuery("");
          setActive(0);
          setOpen(true);
        }}
        className="flex items-center gap-1.5 sm:gap-2 bg-surface border border-line hover:border-cream/40 text-ink-2 hover:text-ink px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
        aria-label="Open Command Search (Cmd+K)"
      >
        <Search size={14} />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden sm:inline-block font-mono text-[10px] bg-surface-2 text-ink-3 px-1.5 py-0.5 rounded border border-line">
          ⌘K
        </kbd>
      </button>

      {open && (
        <Modal title="Commands" onClose={() => setOpen(false)}>
          <label htmlFor="command-search">Search commands</label>
          <input
            id="command-search"
            value={query}
            onKeyDown={handleKey}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            className="my-4 w-full rounded border border-muted p-3"
          />

          <p role="status">
            {filtered[active] ? `Selected ${filtered[active].label} · ` : ""}
            {filtered.length
              ? `${filtered.length} commands`
              : "No commands found"}
          </p>
          <ul className="max-h-64 space-y-2 overflow-y-auto">
            {filtered.map((command, index) => (
              <li key={command.id} id={`command-${index}`}>
                <Button
                  className={
                    index === active ? "underline underline-offset-4" : ""
                  }
                  onClick={() => run(command.run)}
                >
                  {command.label}
                </Button>
              </li>
            ))}
          </ul>
        </Modal>
      )}
    </>
  );
}
