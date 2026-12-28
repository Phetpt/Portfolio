import { useEffect, useId, useRef } from "react";
import type { ReactNode, KeyboardEventHandler } from "react";
import { X } from "lucide-react";
import { cn } from "@/utils/cn";
export function Modal({
  title,
  onClose,
  onKeyDown,
  children,
  showTitle = true,
  maxWidth = "3xl",
  className,
  showCloseButton = true,
  placement = "center",
  initialFocusSelector = "[data-initial-focus]",
}: {
  title: string;
  onClose: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
  children: ReactNode;
  showTitle?: boolean;
  maxWidth?: "xl" | "3xl" | "4xl";
  className?: string;
  showCloseButton?: boolean;
  placement?: "center" | "top";
  initialFocusSelector?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current!;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    (
      dialog.querySelector<HTMLElement>(initialFocusSelector) ??
      dialog.querySelector<HTMLElement>("button, input")
    )?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [initialFocusSelector]);
  return (
    <dialog
      ref={ref}
      onKeyDown={onKeyDown}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        if (
          event.target === event.currentTarget &&
          (event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom)
        )
          onClose();
      }}
      className={cn(
        "w-[calc(100%-2rem)] max-h-[90dvh] border-0 bg-transparent p-0 text-ink overflow-visible",
        placement === "top" ? "mx-auto mt-20 sm:mt-28 mb-auto" : "m-auto",
        maxWidth === "4xl"
          ? "max-w-4xl"
          : maxWidth === "xl"
            ? "max-w-xl"
            : "max-w-3xl",
      )}
    >
      <div
        className={cn(
          "relative w-full bg-surface border border-line rounded-2xl shadow-2xl p-6 sm:p-8 my-auto animate-modal-slide text-ink max-h-[90dvh] overflow-y-auto",
          className,
        )}
      >
        {showCloseButton && (
          <button
            type="button"
            data-initial-focus
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-5 right-5 z-10 p-2 rounded-lg text-ink-2 hover:text-ink bg-surface-2 hover:bg-surface-2/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream cursor-pointer"
          >
            <X size={18} />
          </button>
        )}
        <h2
          id={titleId}
          className={showTitle ? "my-6 text-2xl font-bold" : "sr-only"}
        >
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
