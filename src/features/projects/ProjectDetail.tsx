import {
  CheckCircle,
  Layers,
  Scale,
  AlertOctagon,
  TrendingUp,
  ExternalLink,
} from "lucide-react";
import type { CaseStudy } from "@/types/portfolio";
import { Badge } from "@/Components/common/Badge";
import { Button } from "@/Components/common/Button";
export function ProjectDetail({ project: caseStudy }: { project: CaseStudy }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pr-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="cream">{caseStudy.role}</Badge>
          <Badge variant="subtle">{caseStudy.scale}</Badge>
          <Badge variant="outline">{caseStudy.period}</Badge>
        </div>

        {caseStudy.liveUrl && (
          <Button
            href={caseStudy.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            icon={<ExternalLink size={13} className="order-last" />}
          >
            Open Live Product
          </Button>
        )}
      </div>

      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mb-2">
          {caseStudy.title}
        </h2>
        <p className="text-ink-2 text-base sm:text-lg">{caseStudy.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-line">
        {caseStudy.impactStats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-surface-2 border border-line rounded-xl p-3.5 text-center"
          >
            <div className="text-xl sm:text-2xl font-bold font-mono text-cream mb-1">
              {stat.value}
            </div>
            <div className="text-xs text-ink-3 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-500">
          <AlertOctagon size={16} />
          <span>The Challenge &amp; Architectural Bottlenecks</span>
        </div>
        <p className="text-sm text-ink-2 leading-relaxed bg-surface-2 border border-line p-4 rounded-xl">
          {caseStudy.problem}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-cream">
          <Layers size={16} />
          <span>System Architecture &amp; Implementation</span>
        </div>
        <ul className="space-y-2.5">
          {caseStudy.architectureDetails.map((detail, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-ink-2">
              <CheckCircle size={16} className="text-cream shrink-0 mt-0.5" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-cream">
          <Scale size={16} />
          <span>Architectural Trade-offs &amp; Decisions</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {caseStudy.tradeoffs.map((t, idx) => (
            <div
              key={idx}
              className="bg-surface-2 border border-line rounded-xl p-4 flex flex-col justify-between"
            >
              <div>
                <div className="font-bold text-sm text-cream mb-1.5">
                  {t.choice}
                </div>
                <div className="text-xs text-ink-2 mb-2 leading-relaxed">
                  <span className="text-ink-3 font-medium">Why chosen: </span>
                  {t.why}
                </div>
              </div>
              <div className="text-xs text-ink-2 bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg leading-relaxed">
                <span className="text-rose-400 font-semibold">
                  Rejected alternative:{" "}
                </span>
                {t.alternativeRejected}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-cream">
          <TrendingUp size={16} />
          <span>Key Engineering Outcomes</span>
        </div>
        <ul className="space-y-2">
          {caseStudy.keyOutcomes.map((outcome, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm text-ink-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cream mt-2 shrink-0" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default ProjectDetail;
