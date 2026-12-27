import { experienceData } from "@/data/experience";
import { SectionHeader } from "@/Components/common/SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeader title="Experience" />
      <ol className="mt-8 space-y-10">
        {experienceData.map((item) => (
          <li key={item.id} className="border-l-2 border-muted pl-6">
            <article className="grid gap-4 md:grid-cols-[12rem_1fr]">
              <p className="text-muted">{item.period}</p>
              <div>
                <h3 className="text-xl font-semibold">{item.role}</h3>
                <p className="text-muted">
                  {item.company} · {item.location}
                </p>
                <p className="mt-4 leading-7">{item.summary}</p>
                {item.teamSize && (
                  <p className="mt-2 text-muted">{item.teamSize}</p>
                )}
                <ul className="mt-4 list-disc space-y-2 pl-5">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <p className="mt-4 text-muted">
                  {item.technologies.join(" · ")}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
