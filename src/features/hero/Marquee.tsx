import { useState } from "react";
import { candidateProfile } from "@/data/profile";

export function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Areas of expertise"
      className="mx-auto max-w-5xl overflow-hidden px-6"
    >
      <button
        type="button"
        className="min-h-11 underline"
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        {paused ? "Resume animation" : "Pause animation"}
      </button>
      <div
        style={{ animationPlayState: paused ? "paused" : undefined }}
        className="marquee-track flex w-max gap-8 py-4"
      >
        {candidateProfile.specializations.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}
