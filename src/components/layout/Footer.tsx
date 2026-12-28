import { AvailabilityStatus } from "@/components/common/AvailabilityStatus";
import { SocialLinks } from "@/components/common/SocialLinks";
import { Container } from "@/components/common/Container";
import { isHome } from "@/utils/projectUrl";
import { features } from "@/config/features";

import { Mail, ArrowUp } from "lucide-react";
import { candidateProfile } from "@/data/profile";
const currentYear = new Date().getFullYear();
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };
  if (isHome && features.contact) {
    return (
      <footer className="border-t border-line bg-surface/60">
        <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-5 text-ink-3">
          <span className="text-xs font-mono">
            &copy; {currentYear} {candidateProfile.name}.
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 min-h-9 cursor-pointer text-sm text-ink-2 hover:text-cream transition-colors"
          >
            Back to Top <ArrowUp size={16} aria-hidden="true" />
          </button>
        </Container>
      </footer>
    );
  }
  return (
    <footer className="w-full border-t border-line bg-surface/60 pt-8 pb-6 transition-colors">
      <Container className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-6">
        <div>
          <div className="font-bold text-ink text-lg tracking-tight mb-1">
            {candidateProfile.name.split(" ")[0]}
            <span className="text-cream">.</span>
          </div>
          <div className="text-sm text-ink-2">{candidateProfile.title}</div>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 min-[360px]:gap-x-4 gap-y-1 text-sm text-ink-2">
          <a
            href={`mailto:${candidateProfile.email}`}
            className="inline-flex min-h-9 items-center gap-1 sm:gap-2 hover:text-cream transition-colors"
          >
            <Mail size={16} />
            <span>Email</span>
          </a>

          <SocialLinks compact />
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex size-9 items-center justify-center hover:text-cream transition-colors cursor-pointer ml-auto md:ml-2 border border-line hover:border-cream/50 rounded-lg bg-surface text-ink-2"
            aria-label="Back to Top"
          >
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </Container>

      <div className="border-t border-line pt-4">
        <Container className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-ink-3">
          <span>
            &copy; {currentYear} {candidateProfile.name}.
          </span>
          <AvailabilityStatus />
        </Container>
      </div>
    </footer>
  );
}
