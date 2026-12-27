import { candidateProfile } from "@/data/profile";
import { useState, useEffect, useRef } from "react";
import Button from "@/Components/common/Button";

export function CopyEmail() {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;

      if (timer.current !== null) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(candidateProfile.email);

      if (!mounted.current) return;

      setMessage("Email copied");
    } catch {
      if (!mounted.current) return;

      setMessage(
        `Could not copy. Please copy manually: ${candidateProfile.email}`,
      );
    }

    if (timer.current !== null) {
      clearTimeout(timer.current);
    }

    timer.current = setTimeout(() => {
      setMessage("");
      timer.current = null;
    }, 5000);
  }

  return (
    <div className="mt-4">
      <Button onClick={copy}>Copy email</Button>
      <p role="status" className="mt-2 break-words text-muted">
        {message}
      </p>
    </div>
  );
}
