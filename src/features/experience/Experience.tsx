import React from "react";
import { Briefcase, Users } from "lucide-react";
import { experienceData } from "@/data/experience";
import { SectionHeader } from "@/Components/common/SectionHeader";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Background"
          tagIcon={<Briefcase size={14} />}
          title="Experience & Education"
          gradientWord="Education"
          subtitle="My internships, university studies, and the projects I worked on along the way."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-line space-y-12 max-w-4xl mx-auto">
          {experienceData.map((exp) => (
            <div key={exp.id} className="relative group">
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-cream border-4 border-bg shadow-sm shadow-cream/40 group-hover:scale-125 transition-transform" />

              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                  {exp.role}
                </h3>
                <span className="font-mono text-xs sm:text-sm text-ink-3">
                  {exp.period}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-sm text-ink-3 mb-3">
                <span className="font-semibold text-cream">{exp.company}</span>
                <span>•</span>
                <span>{exp.location}</span>
                {exp.teamSize && (
                  <>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-cream bg-cream/10 border border-cream/20 px-2.5 py-0.5 rounded-full font-mono">
                      <Users size={12} />
                      <span>{exp.teamSize}</span>
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm text-ink-2 leading-relaxed mb-4">
                {exp.summary}
              </p>

              <ul className="space-y-2 mb-5">
                {exp.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-2 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cream mt-2 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono text-ink-2 bg-surface-2 border border-line px-2 py-0.5 rounded hover:text-ink hover:border-cream/40 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
