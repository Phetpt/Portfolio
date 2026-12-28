import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { candidateProfile } from "@/data/profile";
const currentYear = new Date().getFullYear();
export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };
  return (
    <footer className="w-full border-t border-line bg-surface/60 pt-16 pb-8 relative overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 pb-12">
        <div>
          <div className="font-bold text-ink text-lg tracking-tight mb-1">
            {candidateProfile.name.split(" ")[0]}
            <span className="text-cream">.</span>
          </div>
          <div className="text-sm text-ink-2">{candidateProfile.title}</div>
          <div className="text-xs text-ink-3 mt-2 font-mono">
            Designed &amp; built with React 19, TypeScript &amp; Tailwind CSS
            v4.
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-ink-2">
          <a
            href={`mailto:${candidateProfile.email}`}
            className="inline-flex items-center gap-2 hover:text-cream transition-colors"
          >
            <Mail size={16} />
            <span>Email</span>
          </a>

          <a
            href={candidateProfile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-cream transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            <span>GitHub</span>
          </a>

          <a
            href={candidateProfile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-cream transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span>LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-cream transition-colors cursor-pointer ml-2 border border-line hover:border-cream/50 px-3 py-1.5 rounded-lg bg-surface text-ink-2"
            aria-label="Scroll to top"
          >
            <ArrowUp size={14} />
            <span>Top</span>
          </button>
        </div>
      </div>

      <div
        className="pointer-events-none select-none px-4 sm:px-8 border-t border-line/60 pt-4"
        aria-hidden="true"
      >
        <div className="max-w-7xl mx-auto text-center">
          <span className="block whitespace-nowrap text-[clamp(3rem,18vw,16rem)] font-black leading-[1.2] tracking-tighter text-ink/15">
            {candidateProfile.name.split(" ")[0]}
          </span>
        </div>
      </div>

      <div className="border-t border-line mt-2 pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-ink-3">
          <span>
            &copy; {currentYear} {candidateProfile.name}. All rights reserved.
          </span>
          <span>{candidateProfile.status}</span>
        </div>
      </div>
    </footer>
  );
};
