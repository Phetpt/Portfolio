import { caseStudy } from "@/data/projects";

export function readProjectId(): string | null {
  const url = new URL(window.location.href);
  const value = url.searchParams.get("project");
  const exists = caseStudy.some((project) => project.id === value);
  return exists ? value : null;
}

export function projectUrl(id: string | null): URL {
  const url = new URL(window.location.href);
  if (id === null) {
    url.searchParams.delete("project");
  } else {
    url.searchParams.set("project", id);
  }
  return url;
}
