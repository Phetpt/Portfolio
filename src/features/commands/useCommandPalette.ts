import { useCopyEmail } from "@/hooks/useCopyEmail";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { commands, type Command } from "./commands";
export function useCommandPalette(onOpen?: () => void) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { status, message, copyEmail, resetCopy } = useCopyEmail();
  const frame = useRef<number | null>(null);

  const show = useCallback(() => {
    onOpen?.();
    setOpen(true);
    setQuery("");
    setActive(0);
    resetCopy();
  }, [onOpen, resetCopy]);
  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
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
      show();
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [open, show]);
  function execute({ action }: Command) {
    if (action === "copy-email") {
      void copyEmail();
      return;
    }
    setOpen(false);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      action();
    });
  }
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
      execute(filtered[active]);
    }
  }

  function search(value: string) {
    resetCopy();
    setQuery(value);
    setActive(0);
  }
  return {
    open,
    show,
    close: () => setOpen(false),
    query,
    search,
    active,
    setActive,
    status,
    message,
    filtered,
    execute,
    key,
  };
}
