import { GitHubMark } from "@/components/common/GitHubMark";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { cn } from "@/utils/cn";

export function ProjectLinks({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  if (!project.githubUrl && !project.liveUrl) return null;
  return (
    <div
      className={cn(
        "flex shrink-0",
        compact ? "-mr-2 -mt-1 gap-1" : "mt-4 gap-6",
      )}
    >
      {[
        { href: project.githubUrl, label: "GitHub", icon: <GitHubMark /> },
        {
          href: project.liveUrl,
          label: "Live Demo",
          icon: <ExternalLink size={18} aria-hidden="true" />,
        },
      ].map(
        ({ href, label, icon }) =>
          href && (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} for ${project.title} (opens in a new tab)`}
              className={cn(
                "group relative inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors",
                compact
                  ? "z-10 size-10 text-ink-2 hover:bg-surface-2 hover:text-cream"
                  : "py-2 text-cream hover:underline underline-offset-4",
              )}
            >
              {icon}
              <span
                className={
                  compact
                    ? "absolute right-0 top-full z-10 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-bg group-hover:block group-focus-visible:block"
                    : undefined
                }
              >
                {label}
              </span>
            </a>
          ),
      )}
      {!compact && project.isCurrentSite && (
        <span className="self-center text-sm text-ink-2">
          Currently viewing
        </span>
      )}
    </div>
  );
}
