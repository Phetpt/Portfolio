import { useCallback, useEffect, useRef, useState } from "react";
import { candidateProfile } from "@/data/profile";

export function useCopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const attempt = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const cancel = useCallback(() => {
    attempt.current++;
    window.clearTimeout(timer.current);
  }, []);
  useEffect(() => cancel, [cancel]);
  const resetCopy = useCallback(() => {
    cancel();
    setStatus("idle");
  }, [cancel]);
  const copyEmail = useCallback(async () => {
    resetCopy();
    const current = attempt.current;
    try {
      await navigator.clipboard.writeText(candidateProfile.email);
      if (attempt.current !== current) return;
      setStatus("copied");
      timer.current = window.setTimeout(resetCopy, 2000);
    } catch {
      if (attempt.current === current) setStatus("error");
    }
  }, [resetCopy]);
  const message =
    status === "copied"
      ? "Email copied"
      : status === "error"
        ? `Copy this address manually: ${candidateProfile.email}`
        : "";
  return { copyEmail, resetCopy, status, message };
}
