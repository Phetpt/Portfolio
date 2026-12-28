import { Contact } from "@/features/contact/Contact";
import { Hero } from "@/features/hero/Hero";
import { About } from "@/features/about/About";
import { Projects } from "@/features/projects/Projects";
import { TechStack } from "@/features/tech/TechStack";
import { Experience } from "@/features/experience/Experience";
import { features } from "@/config/features";

export function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 relative">
      <div className="grain" aria-hidden="true" />

      {features.hero && <Hero />}
      {features.about && <About />}
      {features.projects && <Projects />}
      {features.techStack && <TechStack />}
      {features.experience && <Experience />}
      {features.contact && <Contact />}
    </main>
  );
}
