import { TechTag } from "@/components/common/TechTag";
import {
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  TicketCheck,
  ClipboardList,
} from "lucide-react";
import { Card } from "@/components/common/Card";
import { cn } from "@/utils/cn";
import type { Project } from "@/types/portfolio";

import { ProjectLinks } from "./ProjectLinks";
import { projectUrl } from "@/utils/projectUrl";

const highlightIcons = {
  calendar: CalendarDays,
  permissions: ShieldCheck,
  ticket: TicketCheck,
  bookings: ClipboardList,
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card
      className={cn(
        "group/project flex min-w-0 flex-col gap-4 bg-surface/50 p-4 sm:p-5 duration-300 ease-out motion-reduce:transition-none",
        "hover:border-cream/50 hover:bg-surface hover:shadow-[0_8px_32px_-6px] hover:shadow-cream/10 motion-safe:hover:-translate-y-1",
        "focus-within:border-cream/50 focus-within:bg-surface focus-within:shadow-[0_8px_32px_-6px] focus-within:shadow-cream/10 motion-safe:focus-within:-translate-y-1",
        project.featured && "md:col-span-2",
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-bold text-ink tracking-tight transition-colors duration-300 group-hover/project:text-cream group-focus-within/project:text-cream">
            {project.title}
          </h3>
          <ProjectLinks compact project={project} />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          {project.summary}
        </p>
      </div>
      {!!project.highlights?.length && (
        <ul className="grid sm:grid-cols-2 gap-3">
          {project.highlights.map(({ icon, title, detail }) => {
            const Icon = highlightIcons[icon];
            return (
              <li
                key={title}
                className="flex items-start gap-2.5 rounded-lg border border-line bg-surface-2/40 p-3"
              >
                <span className="rounded-lg bg-cream/10 p-1.5 text-cream">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-ink">{title}</h4>
                  <p className="mt-0.5 text-[13px] text-ink-2 leading-5">
                    {detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <div className="space-y-2">
        <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
          {project.tags.map((name) => (
            <TechTag name={name} key={name} />
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={projectUrl(project.id)}
            className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-cream cursor-pointer after:absolute after:inset-0 after:rounded-xl focus-visible:underline underline-offset-4"
            aria-label={`View details for ${project.title}`}
          >
            View Details
            <ArrowRight
              className="motion-safe:transition-transform duration-300 motion-safe:group-hover/project:translate-x-1 motion-safe:group-focus-within/project:translate-x-1"
              size={16}
              aria-hidden="true"
            />
          </a>
          {project.isCurrentSite && (
            <span className="text-xs text-ink-2">Currently viewing</span>
          )}
        </div>
      </div>
    </Card>
  );
}
