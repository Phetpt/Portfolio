import { ProjectGallery } from "./ProjectGallery";
import { ArrowRight, ArrowLeft } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ProjectLinks } from "./ProjectLinks";
import { projects } from "@/data/projects";
import { homeLink, projectUrl } from "@/utils/projectUrl";

const heading = "text-2xl font-bold tracking-tight text-ink mb-4";
const link =
  "inline-flex gap-2 items-center py-2 text-sm font-medium text-cream hover:underline underline-offset-4";
function BackLink() {
  return (
    <a href={homeLink("projects")} className={link}>
      <ArrowLeft size={16} aria-hidden="true" />
      Back to Projects
    </a>
  );
}

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-full max-w-4xl mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-16 text-ink-2 leading-relaxed"
    >
      <BackLink />
      <article className="mt-7 space-y-10 sm:space-y-12">
        <header>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink text-balance">
            {project.title}
          </h1>
          <p className="mt-4 font-mono text-xs sm:text-sm text-cream">
            {[project.role, project.context, project.period]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <p className="mt-5 text-lg leading-relaxed">{project.summary}</p>
          <ProjectLinks project={project} />
        </header>
        {!!project.screenshots?.length && (
          <ProjectGallery images={project.screenshots} />
        )}
        <section className="border-t border-line pt-9">
          <h2 className={heading}>Overview</h2>
          <p>{project.overview}</p>
        </section>
        <section>
          <h2 className={heading}>My Contributions</h2>
          <p>{project.contribution}</p>
        </section>
        <section>
          <h2 className={heading}>Key Features</h2>
          <ul className="space-y-3 list-disc marker:text-cream pl-5">
            {project.features.map((item) => (
              <li key={item.title}>
                <strong className="font-semibold text-ink">{item.title}</strong>{" "}
                — {item.detail}
              </li>
            ))}
          </ul>
        </section>
        {project.flow && (
          <section>
            <h2 className={heading}>User Flow · {project.flow.title}</h2>
            <ol className="grid md:grid-flow-col md:auto-cols-fr gap-3 text-sm">
              {project.flow.steps.map((step, i) => (
                <li
                  key={step}
                  className="border-l-2 md:border-l-0 md:border-t-2 border-cream/40 pl-3 md:pl-0 md:pt-2 flex md:flex-col gap-2"
                >
                  <span className="font-mono text-cream text-xs leading-6">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium text-ink">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}
        {!!project.architecture?.length && (
          <section>
            <h2 className={heading}>System Architecture</h2>
            <ol className="grid md:grid-cols-3 gap-7">
              {project.architecture.map((layer, i, layers) => (
                <li key={layer.title} className="relative flex flex-col">
                  <div className="rounded-lg border border-line bg-surface p-4 text-sm flex-1">
                    <h3 className="text-cream font-semibold mb-1">
                      {layer.title}
                    </h3>
                    <p>{layer.detail}</p>
                  </div>
                  {i + 1 < layers.length && (
                    <ArrowRight
                      aria-hidden="true"
                      size={16}
                      className="absolute top-full mt-1.5 left-1/2 -translate-x-1/2 rotate-90 md:mt-0 md:top-1/2 md:-translate-y-1/2 md:left-full md:ml-1.5 md:translate-x-0 md:rotate-0 text-cream"
                    />
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}
        {!!project.decisions?.length && (
          <section className="border-t border-line pt-6">
            <h2 className={heading}>Technical Decisions</h2>
            <div className="space-y-4">
              {project.decisions.map((item) => (
                <div key={item.title}>
                  <h3 className="font-semibold text-ink mb-1">{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <section>
          <h2 className={heading} id="stack">
            Tech Stack
          </h2>
          <table
            aria-labelledby="stack"
            className="text-left w-full text-sm sm:text-base"
          >
            <thead className="text-ink">
              <tr>
                <th scope="col" className="py-3 pr-3">
                  Layer
                </th>
                <th scope="col">Technology</th>
              </tr>
            </thead>
            <tbody>
              {project.stack.map((row) => (
                <tr key={row.layer} className="border-t border-line">
                  <th scope="row" className="py-3 pr-3 font-medium align-top">
                    {row.layer}
                  </th>
                  <td className="py-3">{row.technology}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </article>
      <ProjectNavigation project={project} />
    </main>
  );
}

function ProjectNavigation({ project }: { project: Project }) {
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  return (
    <nav
      aria-label="Project navigation"
      className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6"
    >
      <BackLink />
      <div className="flex flex-wrap gap-x-5 gap-y-1">
        {previous && (
          <a
            href={projectUrl(previous.id)}
            className={link}
            aria-label={`Previous Project — ${previous.title}`}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Previous Project
          </a>
        )}
        {next && (
          <a
            href={projectUrl(next.id)}
            className={link}
            aria-label={`Next Project — ${next.title}`}
          >
            Next Project
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </nav>
  );
}
