import { candidateProfile } from "@/data/profile";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mx-auto max-w-5xl border-t border-muted px-6 py-8 text-muted">
      © {year} {candidateProfile.name} ·{" "}
      <a href={`mailto:${candidateProfile.email}`}>Email</a>
    </footer>
  );
}
