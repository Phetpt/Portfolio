import React from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import type { CaseStudy } from "@/types/portfolio";
import { Card } from "@/Components/common/Card";
import { Button } from "@/Components/common/Button";
import { Badge } from "@/Components/common/Badge";
import { cn } from "@/utils/cn";
interface ProjectCardProps {
  project: CaseStudy;
  onOpen: (id: string) => void;
}
export const ProjectCard: React.FC<ProjectCardProps> = ({
  project: caseStudy,
  onOpen,
}) => {
  return (
    <Card
      className={cn(
        "p-6 sm:p-8 flex flex-col justify-between gap-6 bg-surface border-line transition-all duration-300",
        caseStudy.featured &&
          "lg:col-span-2 border-cream/40 bg-surface/90 shadow-xl shadow-cream/5",
      )}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {caseStudy.featured && (
            <Badge variant="cream" dot pulse icon={<Sparkles size={12} />}>
              Featured Project
            </Badge>
          )}
          <Badge variant="cream">{caseStudy.role}</Badge>
          <Badge variant="subtle">{caseStudy.scale}</Badge>
          <Badge variant="outline">{caseStudy.period}</Badge>
        </div>

        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mb-1.5">
            {caseStudy.title}
          </h3>
          <p className="text-sm font-medium text-cream">{caseStudy.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {caseStudy.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono text-ink-2 bg-surface-2 border border-line px-2 py-0.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-sm text-ink-2 leading-relaxed">
          {caseStudy.summary}
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Button
            variant={caseStudy.featured ? "primary" : "outline"}
            size="sm"
            onClick={() => onOpen(caseStudy.id)}
            icon={<ArrowUpRight size={14} className="order-last" />}
            aria-label={`Read Case Study for ${caseStudy.title}`}
          >
            Read Case Study
          </Button>

          {caseStudy.liveUrl && (
            <Button
              href={caseStudy.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              icon={<ExternalLink size={13} className="order-last" />}
            >
              Visit Live App
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-6 border-t border-line">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {caseStudy.impactStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-surface-2 border border-line rounded-lg p-2.5 text-center"
            >
              <div className="text-base sm:text-lg font-bold font-mono text-cream">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-[11px] text-ink-3 font-medium break-words">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-surface-2 border border-line rounded-xl p-3.5 flex items-start gap-2.5">
          <CheckCircle2 size={16} className="text-cream shrink-0 mt-0.5" />
          <div className="text-xs text-ink-2 leading-relaxed">
            <span className="font-semibold text-cream font-mono uppercase text-[10px] block mb-0.5">
              Top Architectural Highlight
            </span>
            {caseStudy.architectureDetails[0]}
          </div>
        </div>
      </div>
    </Card>
  );
};
