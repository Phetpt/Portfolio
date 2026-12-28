import { features } from "@/config/features";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  Search,
  Compass,
  FileText,
  Code,
  Check,
  ArrowRight,
} from "lucide-react";
import { Modal } from "@/Components/common/Modal";
import { candidateProfile, resume } from "@/data/profile";
import { caseStudy } from "@/data/projects";
import { adrsList } from "@/data/adrs";
import { useProjects } from "@/hooks/useProjects";
import { useADR } from "@/hooks/useADR";
import { navigation } from "@/data/navigation";
type Command = {
  id: string;
  title: string;
  category: "Navigation" | "Case Study" | "ADR" | "Action";
  action: () => void;
};
export function CommandPalette({ onOpen }: { onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const frame = useRef<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { openProject } = useProjects();
  const { selectADR } = useADR();
  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );
  useEffect(() => {
    const shortcut = (event: globalThis.KeyboardEvent) => {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "k" ||
        event.repeat
      )
        return;
      const target = event.target as HTMLElement | null;
      if (open) {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (
        target?.closest('input, textarea, select, [contenteditable="true"]') ||
        document.querySelector("dialog[open]")
      )
        return;
      event.preventDefault();
      onOpen?.();
      reset();
      setOpen(true);
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [open, onOpen]);
  function reset() {
    if (timer.current !== null) clearTimeout(timer.current);
    setQuery("");
    setActive(0);
    setCopied(false);
    setCopyError("");
  }
  function run(action: () => void) {
    setOpen(false);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      action();
    });
  }
  function navigate(id: string) {
    const target = document.getElementById(id);
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(candidateProfile.email);
      setCopied(true);
      setCopyError("");
      if (timer.current !== null) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        timer.current = null;
        setCopied(false);
        setOpen(false);
      }, 800);
    } catch {
      setCopyError(
        `Copy failed. Select this address instead: ${candidateProfile.email}`,
      );
    }
  }
  function downloadResume() {
    const link = document.createElement("a");
    link.href = resume.href;
    link.download = resume.filename;
    link.click();
  }
  const commands: Command[] = [
    ...navigation.map(({ id, label }) => ({
      id: `nav-${id}`,
      title: `Jump to ${label}`,
      category: "Navigation" as const,
      action: () => run(() => navigate(id)),
    })),
    {
      id: "act-resume",
      title: "Download Resume (PDF)",
      category: "Action",
      action: () => run(downloadResume),
    },
    {
      id: "act-copy-email",
      title: `Copy Email (${candidateProfile.email})`,
      category: "Action",
      action: () => {
        void copyEmail();
      },
    },
    ...(features.projects ? caseStudy : []).map((project) => ({
      id: `cs-${project.id}`,
      title: `Project Case Study: ${project.title}`,
      category: "Case Study" as const,
      action: () =>
        run(() => {
          navigate("projects");
          openProject(project.id);
        }),
    })),
    ...(features.architectureDecisionRecords ? adrsList : []).map((adr) => ({
      id: `adr-${adr.id}`,
      title: `${adr.id}: ${adr.title}`,
      category: "ADR" as const,
      action: () =>
        run(() => {
          selectADR(adr.id);
          navigate("adrs");
        }),
    })),
  ];
  const filtered = commands.filter((command) =>
    `${command.title} ${command.category}`
      .toLocaleLowerCase()
      .includes(query.trim().toLocaleLowerCase()),
  );
  const activeCommandId = filtered[active]?.id;
  useEffect(() => {
    if (open && activeCommandId)
      document
        .getElementById(`option-${activeCommandId}`)
        ?.scrollIntoView({ block: "nearest" });
  }, [activeCommandId, open]);
  function key(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length)
        setActive(
          (index) =>
            (index + (event.key === "ArrowDown" ? 1 : -1) + filtered.length) %
            filtered.length,
        );
    }
    if (event.key === "Home" && filtered.length) {
      event.preventDefault();
      setActive(0);
    }
    if (event.key === "End" && filtered.length) {
      event.preventDefault();
      setActive(filtered.length - 1);
    }
    if (event.key === "Enter" && filtered[active]) {
      event.preventDefault();
      filtered[active].action();
    }
  }
  function icon(category: Command["category"]) {
    if (category === "Navigation")
      return <Compass size={15} className="text-cream" />;
    if (category === "Case Study")
      return <Code size={15} className="text-cream" />;
    return (
      <FileText
        size={15}
        className={category === "ADR" ? "text-amber-500" : "text-cream-hi"}
      />
    );
  }
  return (
    <>
      <button
        type="button"
        onClick={() => {
          onOpen?.();
          reset();
          setOpen(true);
        }}
        className="flex items-center gap-1.5 sm:gap-2 bg-surface border border-line hover:border-cream/40 text-ink-2 hover:text-ink px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
        aria-label="Search ⌘K"
        aria-keyshortcuts="Meta+K Control+K"
      >
        <Search size={14} />
        <span className="hidden sm:inline">Search</span>
        <kbd
          aria-hidden="true"
          className="hidden sm:inline-block font-mono text-[10px] bg-surface-2 text-ink-3 px-1.5 py-0.5 rounded border border-line"
        >
          ⌘K
        </kbd>
      </button>
      {open && (
        <Modal
          title="Command search"
          onClose={() => setOpen(false)}
          showTitle={false}
          showCloseButton={false}
          maxWidth="xl"
          placement="top"
          initialFocusSelector="#command-search"
          className="p-0 sm:p-0 overflow-hidden flex flex-col"
        >
          <div className="flex items-center gap-3 px-5 py-4 border-b border-line bg-surface-2">
            <Search size={18} className="text-ink-3 shrink-0" />
            <input
              id="command-search"
              type="text"
              role="combobox"
              aria-expanded={filtered.length > 0}
              aria-haspopup="listbox"
              aria-controls="command-palette-results"
              aria-autocomplete="list"
              aria-activedescendant={
                filtered[active] ? `option-${filtered[active].id}` : undefined
              }
              aria-label="Search available commands"
              className="w-full bg-transparent text-sm text-ink placeholder-ink-3 focus:outline-none"
              placeholder="Search available commands…"
              value={query}
              onKeyDown={key}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
            />
            {copied && (
              <span
                role="status"
                className="inline-flex items-center gap-1 font-mono text-xs text-cream bg-cream/10 px-2 py-0.5 rounded"
              >
                <Check size={12} /> Copied!
              </span>
            )}
          </div>
          {copyError && (
            <p role="alert" className="px-5 py-3 text-sm text-ink-2">
              {copyError}
            </p>
          )}
          {filtered.length === 0 && (
            <p className="p-6 text-center text-sm text-ink-3" role="status">
              No matching commands found.
            </p>
          )}
          <ul
            hidden={filtered.length === 0}
            id="command-palette-results"
            className="max-h-80 overflow-y-auto p-2 divide-y divide-transparent"
            role="listbox"
            aria-label="Command results"
          >
            {filtered.map((command, index) => (
              <li
                key={command.id}
                id={`option-${command.id}`}
                onClick={command.action}
                onMouseEnter={() => setActive(index)}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer text-sm transition-colors ${index === active ? "bg-cream/15 text-ink border border-cream/40" : "text-ink-2 hover:bg-surface-2 border border-transparent"}`}
                role="option"
                aria-selected={index === active}
              >
                <div className="flex items-center gap-3 truncate">
                  <span className="shrink-0">{icon(command.category)}</span>
                  <span className="truncate">{command.title}</span>
                </div>
                {index === active && (
                  <ArrowRight size={14} className="text-cream shrink-0" />
                )}
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between px-5 py-3 border-t border-line bg-surface-2 text-[11px] font-mono text-ink-3">
            <div className="flex items-center gap-3">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>ESC Close</span>
            </div>
            <span className="hidden sm:inline">
              {candidateProfile.name} Portfolio
            </span>
          </div>
        </Modal>
      )}
    </>
  );
}
