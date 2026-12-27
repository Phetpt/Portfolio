import type { CaseStudy } from "@/types/portfolio";

export default function ProjectDetail({ project }: { project: CaseStudy }) {
  return (
    <div className="space-y-6 leading-7">
      <p className="text-muted">
        {project.subtitle}
        {project.role}
        {project.period}
      </p>
      <p>{project.summary}</p>
      <p>{project.scale}</p>
      <section>
        <h3 className="text-xl font-semibold">Problem</h3>
        <p>{project.problem}</p>
      </section>
      <section>
        <h3 className="text-xl font-semibold">Approach</h3>
        <ul className="list-disc pl-5">
          {project.architectureDetails.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="text-xl font-semibold">Trade Off</h3>
        {project.tradeoffs.map((item) => (
          <div key={item.choice} className="mt-4">
            <h4 className="font-semibold ">{item.choice}</h4>
            <p>{item.why}</p>
            <p className="text-muted">
              Alternative Reject: {item.alternativeRejected}
            </p>
          </div>
        ))}
      </section>
      <section>
        <h3 className="text-xl font-semibold">Key Outcome</h3>
        <ul className="list-disc pl-5">
          {project.keyOutcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <dl>
          {project.impactStats.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="flex flex-wrap gap-4">
        {project.liveUrl && (
          <a className="underline" href={project.liveUrl}>
            Website
          </a>
        )}

        {project.githubUrl && (
          <a className="underline" href={project.githubUrl}>
            Source code
          </a>
        )}
      </div>
    </div>
  );
}
