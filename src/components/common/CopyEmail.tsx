import { Check, Copy } from "lucide-react";
import { useCopyEmail } from "@/hooks/useCopyEmail";
import { Button } from "./Button";
import { cn } from "@/utils/cn";

export function CopyEmail({ compact = false }: { compact?: boolean }) {
  const { copyEmail, status, message } = useCopyEmail();
  const Icon = status === "copied" ? Check : Copy;
  return (
    <div className="relative">
      <Button
        type="button"
        aria-label="Copy Email"
        title={compact ? "Copy Email" : undefined}
        onClick={copyEmail}
        variant={compact ? "ghost" : "secondary"}
        size="lg"
        className={compact ? "size-10 p-0" : undefined}
        icon={<Icon size={compact ? 16 : 18} aria-hidden="true" />}
      >
        {!compact && "Copy Email"}
      </Button>
      <span
        role="status"
        className={cn(
          "absolute bottom-full mb-1 z-10 w-max max-w-[min(16rem,80vw)] rounded-lg bg-ink px-2 py-1 text-xs text-bg empty:hidden select-text",
          compact ? "right-0" : "left-1/2 -translate-x-1/2",
        )}
      >
        {message}
      </span>
    </div>
  );
}
