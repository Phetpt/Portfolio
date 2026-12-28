import { projects } from "@/data/projects";
import { features } from "@/config/features";

const base = import.meta.env.BASE_URL;
export const projectUrl = (id: string) =>
  base + "projects/" + encodeURIComponent(id) + "/";
const path = location.pathname
  .slice(base.length)
  .replace(/index\.html$/, "")
  .replace(/\/$/, "");
export const isHome = !path;
export const homeLink = (section: string) =>
  (isHome ? "" : base) + "#" + section;
export const currentProject = features.projects
  ? projects.find((item) => path === "projects/" + item.id)
  : undefined;

export function redirectLegacyProject() {
  const url = new URL(location.href);
  const id = url.searchParams.get("project");
  if (!isHome || !id || !features.projects) return false;
  url.searchParams.delete("project");
  url.pathname = projects.some((item) => item.id === id)
    ? projectUrl(id)
    : base + "404.html";
  url.hash = "";
  location.replace(url);
  return true;
}
