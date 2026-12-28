import { Container } from "@/components/common/Container";
import { Sparkles } from "lucide-react";
import { candidateProfile, coreFocusAreas } from "@/data/profile";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SpecializationCard } from "./SpecializationCard";
export function About() {
  return (
    <section id="about" className="section-spacing relative overflow-x-clip">
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-96 max-w-full h-96 bg-cream/5 blur-3xl pointer-events-none -z-10 rounded-full"
        aria-hidden="true"
      />

      <Container>
        <SectionHeader
          tag="About"
          tagIcon={<Sparkles size={13} />}
          title="About Me"
          subtitle="My path from industrial engineering to software development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col bg-surface border border-line rounded-xl p-5 sm:p-6 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-ink mb-5 tracking-tight">
              My Background & Approach
            </h3>

            {/* Background & Approach */}
            <div className="flex-1 space-y-3.5 text-ink-2 text-base leading-[1.65] text-pretty">
              <p>
                I’m{" "}
                <strong className="text-ink font-semibold">
                  {candidateProfile.name} (Phet)
                </strong>
                , a {candidateProfile.title}. I hold a bachelor’s degree in
                Industrial Engineering from Kasetsart University and am
                currently pursuing a master’s degree in Software Engineering at
                Chulalongkorn University.
              </p>

              <p>
                My engineering background taught me to look at how the parts of
                a system work together, identify bottlenecks, and find practical
                ways to improve the system. I bring that same mindset to
                software development.
              </p>

              <p>
                Before building a feature, I like to understand the problem it
                solves, who will use it, and how it fits into the rest of the
                application. I care about writing code that’s{" "}
                <strong className="text-ink font-semibold">
                  easy to read, maintain, and build upon.
                </strong>
              </p>
            </div>

            {/* Profile Metadata */}
            <dl className="mt-6 pt-5 border-t border-line grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 sm:gap-x-6 gap-y-3 text-xs sm:text-[13px] font-mono text-ink-3">
              <dt>Location</dt>
              <dd className="text-ink">{candidateProfile.location}</dd>
              <dt>Target Roles</dt>
              <dd className="text-cream font-semibold">
                {candidateProfile.targetRoles.join(" / ")}
              </dd>
              <dt>Focus</dt>
              <dd className="text-ink">Web Applications &amp; System Design</dd>
            </dl>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 lg:auto-rows-fr gap-4">
            {coreFocusAreas.map((area) => (
              <SpecializationCard key={area.title} area={area} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
