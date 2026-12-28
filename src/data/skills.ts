import type { TechCategory } from "@/types/portfolio";

function technology(name: string, icon?: string) {
  if (!icon) return { name };
  return {
    name,
    icon: `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${icon}.svg`,
  };
}

export const techCategories: TechCategory[] = [
  {
    title: "Languages",
    skills: [
      technology("TypeScript", "typescript/typescript-original"),
      technology("JavaScript", "javascript/javascript-original"),
      technology("Java", "java/java-original"),
      technology("Python", "python/python-original"),
      technology("SQL"),
      technology("HTML5", "html5/html5-original"),
      technology("CSS3", "css3/css3-original"),
    ],
  },
  {
    title: "Frontend & Mobile",
    skills: [
      technology("React", "react/react-original"),
      technology("React Native", "react/react-original"),
      technology("Next.js", "nextjs/nextjs-original"),
      technology("Redux Toolkit", "redux/redux-original"),
      technology("Tailwind CSS", "tailwindcss/tailwindcss-original"),
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      technology("Node.js", "nodejs/nodejs-original"),
      technology("Express.js", "express/express-original"),
      technology("Spring Boot", "spring/spring-original"),
      technology("REST APIs"),
      technology("PostgreSQL", "postgresql/postgresql-original"),
      technology("MongoDB", "mongodb/mongodb-original"),
      technology("MySQL", "mysql/mysql-original"),
    ],
  },
  {
    title: "Testing & DevOps",
    skills: [
      technology("Playwright", "playwright/playwright-original"),
      technology("Git", "git/git-original"),
      technology("GitHub Actions", "githubactions/githubactions-original"),
      technology("GitLab CI/CD", "gitlab/gitlab-original"),
      technology("Vercel", "vercel/vercel-original-wordmark"),
    ],
  },
  {
    title: "Data",
    skills: [
      technology("pandas", "pandas/pandas-original"),
      technology("NumPy", "numpy/numpy-original"),
    ],
  },
];
