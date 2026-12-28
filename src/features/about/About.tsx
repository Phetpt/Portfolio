import React from "react";
import {
  Activity,
  ShieldCheck,
  Zap,
  Award,
  Network,
  Users,
  Layers,
  Smartphone,
  Sparkles,
  Server,
} from "lucide-react";
import { candidateProfile } from "@/data/profile";
import { impactMetrics } from "@/data/metrics";
import type { MetricIconType } from "@/types/portfolio";
import { Card } from "@/Components/common/Card";
import { SectionHeader } from "@/Components/common/SectionHeader";
import { features } from "@/config/features";

export const About: React.FC = () => {
  const getMetricIcon = (iconName: MetricIconType) => {
    switch (iconName) {
      case "Layers":
        return <Layers size={20} />;
      case "Network":
        return <Network size={20} />;
      case "Users":
        return <Users size={20} />;
      case "Activity":
        return <Activity size={20} className="text-cream" />;
      case "Zap":
        return <Zap size={20} className="text-cream-hi" />;
      case "ShieldCheck":
        return <ShieldCheck size={20} className="text-cream" />;
      case "TrendingUp":
        return <Award size={20} className="text-cream" />;
    }
  };

  const coreFocusAreas = [
    {
      icon: Layers,
      title: "Frontend development",
      description:
        "I built reusable React components for employee records, role assignments, and administrative forms.",
    },
    {
      icon: Server,
      title: "Backend development",
      description:
        "I built REST APIs with Java and Spring Boot, separating request handling, business logic, and database access.",
    },
    {
      icon: Smartphone,
      title: "Mobile development",
      description:
        "I built React Native screens for browsing courses and tracking learning progress through a shared API layer.",
    },
    {
      icon: Zap,
      title: "Data fetching & caching",
      description:
        "I cached responses and deduplicated requests so screens could share employee data without making redundant API calls.",
    },
  ];

  return (
    <section
      id="about"
      className="py-16 md:py-20 relative overflow-x-clip scroll-mt-20"
    >
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-96 max-w-full h-96 bg-cream/5 blur-3xl pointer-events-none -z-10 rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Background"
          tagIcon={<Sparkles size={13} />}
          title="About Me."
          subtitle="My path from industrial engineering to software development."
          align="center"
          className="max-w-3xl"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col bg-surface border border-line rounded-2xl p-5 sm:p-8 backdrop-blur-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-ink mb-5 tracking-tight">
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

              {features.architectureDecisionRecords && (
                <p>
                  You can explore the reasoning behind my technical decisions in
                  the{" "}
                  <a
                    className="text-ink font-medium underline underline-offset-4 hover:text-cream transition-colors"
                    href="#adrs"
                  >
                    architecture decision records
                  </a>
                  .
                </p>
              )}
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
              <div
                key={area.title}
                className="flex items-center bg-surface border border-line rounded-xl p-5 hover:border-cream/40 hover:bg-surface-2 transition-all duration-200 group"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-surface-2 border border-line group-hover:border-cream/40 transition-colors">
                    <area.icon
                      size={18}
                      className="text-cream shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-ink mb-1 tracking-tight">
                      {area.title}
                    </h3>

                    <p className="text-xs text-ink-2 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {features.engineeringImpact && (
          <div className="mt-16">
            <div className="text-center mb-8">
              <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
                Engineering Impact
              </h3>

              <p className="text-xs sm:text-sm text-ink-3 mt-1">
                A closer look at the internal HR platform I worked on at IFCG.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {impactMetrics.map((metric) => (
                <Card
                  key={metric.id}
                  className="p-6 flex flex-col justify-between hover:border-cream/50 transition-all bg-surface border-line"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-lg bg-surface-2 border border-line">
                        {getMetricIcon(metric.icon)}
                      </div>

                      {metric.change && (
                        <span className="font-mono text-xs font-semibold text-cream bg-cream/10 border border-cream/25 px-2 py-0.5 rounded-full">
                          {metric.change}
                        </span>
                      )}
                    </div>

                    <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink mb-1 font-mono">
                      {metric.value}
                    </div>

                    <div className="text-sm font-semibold text-ink-2 mb-2">
                      {metric.label}
                    </div>
                  </div>

                  <p className="text-xs text-ink-3 leading-relaxed mt-2">
                    {metric.subtext}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default About;
