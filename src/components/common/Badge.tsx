import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm px-3.5 py-1.5 rounded-full transition-colors select-none bg-cream/10 border border-cream/25 text-cream shadow-sm">
      <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
        <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 bg-cream" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-cream" />
      </span>
      {children}
    </span>
  );
}
