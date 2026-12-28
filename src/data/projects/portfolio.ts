import type { Project } from "../../types/portfolio.ts";

export const portfolio: Project = {
  id: "portfolio",
  title: "Personal Developer Portfolio",
  context: "Personal project",
  role: "Frontend Developer",
  isCurrentSite: true,
  summary:
    "A responsive portfolio where visitors can explore my work, read technical case studies, and jump between sections with keyboard shortcuts.",
  tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  overview:
    "The homepage gives visitors a quick way to compare projects by purpose and technology. Each project has a dedicated page where I explain my role, the problems I encountered, and the decisions behind the implementation.",
  contribution:
    "I built the project cards, case study templates, and screenshot gallery in React. I also connected the navigation and command palette to the same set of sections so visitors can find their way around with a mouse, a keyboard, or a touchscreen.",
  features: [
    {
      title: "Keyboard navigation",
      detail:
        "Press Cmd + K or Ctrl + K to search for a section or action. Use the arrow keys to move through results and Enter to select one.",
    },
    {
      title: "Theme preferences",
      detail:
        "The site follows the system theme on first visit and remembers a manual selection across visits.",
    },
    {
      title: "Screenshot gallery",
      detail:
        "Visitors can swipe through previews on mobile or open a larger view and navigate with the arrow keys.",
    },
  ],
  architecture: [
    {
      title: "Project data",
      detail:
        "Each TypeScript module describes one project, including its links, technology stack, and optional screenshots.",
    },
    {
      title: "React views",
      detail:
        "The card and detail page read from the same project record. Sections appear only when the project includes the relevant content.",
    },
    {
      title: "Static pages",
      detail:
        "Vite uses the project IDs to generate a separate HTML entry for each case study during the build.",
    },
  ],
  decisions: [
    {
      title: "Make shared links work on static hosting",
      detail:
        "A visitor opening a case study directly needs a page at that address. Generating an HTML file for each project lets the host serve it on refresh and gives each page its own title and description.",
    },
    {
      title: "Apply the theme before React loads",
      detail:
        "Reading the saved theme in the document head prevents a flash of the wrong background. React then handles changes from the theme switch.",
    },
  ],
  stack: [
    { layer: "Interface", technology: "React, TypeScript" },
    { layer: "Styling", technology: "Tailwind CSS, CSS custom properties" },
    { layer: "Build", technology: "Vite" },
  ],
  screenshots: [
    {
      src: "projects/portfolio/desktop.webp",
      alt: "Pongpat’s homepage with desktop navigation in dark mode",
      caption: "Desktop homepage",
    },
    {
      src: "projects/portfolio/mobile.webp",
      alt: "Mobile project list, navigation menu, and command palette",
      caption: "Mobile navigation",
    },
    {
      src: "projects/portfolio/light.webp",
      alt: "Selected projects and technology tags in light mode",
      caption: "Project cards in light mode",
    },
  ],
  githubUrl: "https://github.com/Phetpt/Portfolio",
};
