import { techCategory } from "@/data/skills";
import { SectionHeader } from "@/Components/common/SectionHeader";
import { TechIcon } from "./TechIcon";
export function TechStack() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeader title="Tech Stack" />

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {techCategory.map((category) => (
          <div key={category.title}>
            <h3 className="font-semibold">{category.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-4">
              {category.skills.map((skill) => (
                <li key={skill.name} className="flex items-center gap-2">
                  <TechIcon
                    key={skill.icon ?? skill.iconType ?? skill.name}
                    skill={skill}
                  />
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
