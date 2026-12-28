import { candidateProfile } from "@/data/profile";
import { Button } from "./Button";
import { GitHubMark } from "./GitHubMark";

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <>
      {[
        { label: "GitHub", url: candidateProfile.github, icon: <GitHubMark /> },
        {
          label: "LinkedIn",
          url: candidateProfile.linkedin,
          icon: (
            <svg
              aria-hidden="true"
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
          ),
        },
      ].map(({ label, url, icon }) =>
        compact ? (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1 sm:gap-2 hover:text-cream transition-colors"
          >
            {icon}
            {label}
          </a>
        ) : (
          <Button
            key={label}
            variant="outline"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </Button>
        ),
      )}
    </>
  );
}
