import { AvailabilityStatus } from "@/components/common/AvailabilityStatus";
import { SocialLinks } from "@/components/common/SocialLinks";
import { Container } from "@/components/common/Container";
import { Mail, MapPin } from "lucide-react";
import { Button } from "@/components/common/Button";
import { candidateProfile } from "@/data/profile";
import { CopyEmail } from "@/components/common/CopyEmail";

export function Contact() {
  const { email, location } = candidateProfile;
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-spacing text-center"
    >
      <Container>
        <h2 id="contact-heading" className="section-heading">
          Get in Touch<span className="text-cream">.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm md:text-base leading-relaxed text-ink-2 text-pretty">
          Feel free to reach out if you’d like to discuss a software engineering
          role or learn more about my work.
        </p>
        <div className="mt-5 text-ink-2">
          <AvailabilityStatus />
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-sm sm:text-base">
          <Mail size={17} aria-hidden="true" className="text-cream shrink-0" />
          <a
            className="hover:text-cream hover:underline underline-offset-4"
            href={`mailto:${email}`}
          >
            {email}
          </a>
          <CopyEmail compact />
        </div>
        <p className="mt-2 flex items-center justify-center gap-2 text-sm text-ink-2">
          <MapPin size={16} aria-hidden="true" className="text-cream" />
          {location}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <SocialLinks />
        </div>
        <Button
          href={`mailto:${email}`}
          size="lg"
          className="mt-6"
          icon={<Mail size={18} aria-hidden="true" />}
        >
          Send Email
        </Button>
      </Container>
    </section>
  );
}
