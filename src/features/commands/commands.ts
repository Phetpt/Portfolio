import { features } from "@/config/features";
import { candidateProfile, resume } from "@/data/profile";
import { projects } from "@/data/projects";
import { projectUrl, homeLink } from "@/utils/projectUrl";
import { navigation } from "@/data/navigation";
export type Command = {
  id: string;
  title: string;
  category: "Navigation" | "Project" | "Action";
  action: (() => void) | "copy-email";
};
function navigate(id: string) {
  const target = document.getElementById(id);
  if (!target) {
    location.assign(homeLink(id));
    return;
  }
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}
function downloadResume() {
  const link = document.createElement("a");
  link.href = resume.href;
  link.download = resume.filename;
  link.click();
}
export const commands: Command[] = [
  ...navigation.map(({ id, label }) => ({
    id: `nav-${id}`,
    title: `Jump to ${label}`,
    category: "Navigation" as const,
    action: () => navigate(id),
  })),
  ...(features.resumeDownload
    ? [
        {
          id: "act-resume",
          title: "Download Resume (PDF)",
          category: "Action" as const,
          action: downloadResume,
        },
      ]
    : []),
  {
    id: "act-copy-email",
    title: `Copy Email (${candidateProfile.email})`,
    category: "Action",
    action: "copy-email",
  },
  ...(features.projects ? projects : []).map((project) => ({
    id: `cs-${project.id}`,
    title: `Project: ${project.title}`,
    category: "Project" as const,
    action: () => location.assign(projectUrl(project.id)),
  })),
];
