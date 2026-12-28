import { candidateProfile } from "@/data/profile";
export function AvailabilityStatus() {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs">
      <span
        aria-hidden="true"
        className="size-2 rounded-full bg-status-healthy motion-safe:animate-pulse-status"
      />
      {candidateProfile.status}
    </span>
  );
}
