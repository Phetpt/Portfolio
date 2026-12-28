import React from "react";
import { Layers } from "lucide-react";
import { techCategory } from "@/data/skills";
import { SectionHeader } from "@/Components/common/SectionHeader";
import { TechIcon } from "./TechIcon";
export const TechStack: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-16 md:py-20 relative overflow-x-clip scroll-mt-20"
    >
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] max-w-full h-[350px] bg-cream/5 blur-3xl pointer-events-none -z-10 rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Skills"
          tagIcon={<Layers size={13} />}
          title="Tech Stack"
          gradientWord="Stack"
          subtitle="Languages, frameworks, databases, and tools I use in my projects."
          align="center"
        />

        <div className="space-y-10 sm:space-y-12">
          {techCategory.map((category) => (
            <div key={category.title} className="flex flex-col">
              <h3 className="text-base sm:text-lg font-semibold text-ink tracking-tight mb-3.5 sm:mb-4">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-xl bg-surface border border-line text-ink text-xs sm:text-sm font-medium hover:border-cream/50 hover:bg-surface-2 hover:-translate-y-0.5 hover:shadow-md hover:shadow-cream/5 transition-all duration-200 cursor-default select-none"
                  >
                    <TechIcon
                      key={skill.icon ?? skill.iconType ?? skill.name}
                      skill={skill}
                    />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
