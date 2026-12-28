import { Container } from "@/components/common/Container";
import { features } from "@/config/features";

import { CopyEmail } from "@/components/common/CopyEmail";
import { ChevronDown, Sparkles } from "lucide-react";
import { candidateProfile } from "@/data/profile";
import { Button } from "@/components/common/Button";
import { ResumeButton } from "@/components/common/ResumeButton";
import { Badge } from "@/components/common/Badge";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-14 md:pt-36 md:pb-18 overflow-hidden"
    >
      <div
        className="absolute top-8 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-radial from-cream/15 via-cream-hi/5 to-transparent blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div
        className="gridlines absolute inset-0 pointer-events-none -z-20 opacity-30"
        aria-hidden="true"
      />

      <Container className="text-center flex flex-col items-center">
        <div className="flex flex-col sm:flex-row items-center gap-2.5 mb-6">
          <span className="text-ink-3 font-mono text-xs sm:text-sm tracking-wide">
            {candidateProfile.location}
          </span>
          <Badge>{candidateProfile.title}</Badge>
        </div>

        <h1 className="text-[clamp(1.7rem,10vw,3rem)] sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-ink mb-6 uppercase">
          <span className="bg-gradient-to-b from-ink via-ink to-ink-2 bg-clip-text text-transparent drop-shadow-sm">
            {candidateProfile.name}
          </span>
        </h1>

        <p className="text-xl md:text-3xl text-ink max-w-4xl mx-auto font-medium leading-snug mb-6 text-balance">
          <span className="font-serif italic text-cream font-normal">
            {candidateProfile.tagline}
          </span>
        </p>

        <p className="text-ink-2 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10 text-balance">
          {candidateProfile.bio}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-14">
          {features.projects && (
            <Button href="#projects" variant="secondary" size="lg">
              View Projects
            </Button>
          )}

          <CopyEmail />
          <ResumeButton placement="hero" />
        </div>

        <div className="w-full max-w-4xl border-t border-line pt-8 flex flex-wrap justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-ink-3 mb-12">
          {candidateProfile.specializations.map((item) => (
            <div key={item} className="inline-flex items-center gap-2">
              <Sparkles size={14} className="text-cream shrink-0" />
              <span className="text-ink-2">{item}</span>
            </div>
          ))}
        </div>

        {features.about && (
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-1.5 text-ink-3 hover:text-cream transition-colors duration-200 group pt-2 cursor-pointer"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase text-ink-3 group-hover:text-cream transition-colors">
              Explore Profile
            </span>
            <div className="animate-scroll-bounce p-1 rounded-full border border-line bg-surface group-hover:border-cream/50">
              <ChevronDown
                size={18}
                className="text-ink-3 group-hover:text-cream"
              />
            </div>
          </a>
        )}
      </Container>
    </section>
  );
}
