import { TechTag } from "@/components/common/TechTag";
import { Container } from "@/components/common/Container";

import { Briefcase, Users } from "lucide-react";
import { experienceData } from "@/data/experience";
import { SectionHeader } from "@/components/common/SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="section-spacing relative">
      <Container>
        <SectionHeader
          tag="Career"
          tagIcon={<Briefcase size={14} />}
          title="Experience & Education"
          subtitle="My internships, university studies, and the projects I worked on along the way."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-line space-y-12 max-w-4xl mx-auto">
          {experienceData.map((exp) => (
            <div key={exp.id} className="relative group">
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-cream border-4 border-bg shadow-sm shadow-cream/40 group-hover:scale-125 transition-transform" />

              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h3 className="text-xl font-bold text-ink tracking-tight">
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
                    className="flex items-start gap-2.5 text-sm text-ink-2 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cream mt-2 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <ul className="flex flex-wrap gap-2">
                {exp.technologies.map((name) => (
                  <TechTag key={name} name={name} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
