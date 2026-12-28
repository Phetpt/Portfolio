import {
  Search,
  Compass,
  FileText,
  Code,
  Check,
  ArrowRight,
} from "lucide-react";
import { Modal } from "@/components/common/Modal";
import { candidateProfile } from "@/data/profile";
import { useCommandPalette } from "./useCommandPalette";
import type { Command } from "./commands";
export function CommandPalette({ onOpen }: { onOpen?: () => void }) {
  const {
    open,
    show,
    close,
    query,
    search,
    active,
    setActive,
    status,
    message,
    filtered,
    execute,
    key,
  } = useCommandPalette(onOpen);
  function icon(category: Command["category"]) {
    if (category === "Navigation")
      return <Compass size={15} className="text-cream" />;
    if (category === "Project")
      return <Code size={15} className="text-cream" />;
    return <FileText size={15} className="text-cream-hi" />;
  }
  return (
    <>
      <button
        type="button"
        onClick={show}
        className="flex items-center gap-1.5 sm:gap-2 bg-surface border border-line hover:border-cream/40 text-ink-2 hover:text-ink px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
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
          onClose={close}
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
              className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder-ink-3 focus:outline-none"
              placeholder="Search available commands…"
              value={query}
              onKeyDown={key}
              onChange={(event) => search(event.target.value)}
            />
            {status === "copied" && (
              <span
                role="status"
                className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-cream bg-cream/10 px-2 py-0.5 rounded"
              >
                <Check size={12} /> {message}
              </span>
            )}
          </div>
          {status === "error" && (
            <p role="alert" className="px-5 py-3 text-sm text-ink-2">
              {message}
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
                onClick={() => execute(command)}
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
