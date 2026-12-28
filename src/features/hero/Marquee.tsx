import React, { useState } from "react";
const items = [
  "React",
  "TypeScript",
  "REST APIs",
  "React Native",
  "Role-Based Access Control",
  "Response Caching",
  "Reusable Components",
  "JWT Authentication",
];
export const Marquee: React.FC = () => {
  const [paused, setPaused] = useState(false);
  return (
    <div
      className="border-y border-line bg-surface/50 overflow-hidden select-none py-3.5 sm:py-4 transition-colors"
      role="group"
      aria-label="Technologies and techniques"
    >
      <button
        type="button"
        className="sr-only focus:not-sr-only focus:relative focus:z-10"
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        {paused ? "Resume ticker" : "Pause ticker"}
      </button>
      <div
        className="flex w-max animate-marquee"
        style={{ animationPlayState: paused ? "paused" : undefined }}
      >
        <div className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14 shrink-0">
          {items.map((item, idx) => (
            <span
              key={`t1-${idx}`}
              className="flex items-center gap-10 sm:gap-14"
            >
              <span className="whitespace-nowrap text-xs sm:text-sm font-semibold tracking-tight text-ink-2">
                {item}
              </span>
              <span
                className="text-cream text-xs select-none"
                aria-hidden="true"
              >
                ✦
              </span>
            </span>
          ))}
        </div>

        <div
          className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14 shrink-0"
          aria-hidden="true"
        >
          {items.map((item, idx) => (
            <span
              key={`t2-${idx}`}
              className="flex items-center gap-10 sm:gap-14"
            >
              <span className="whitespace-nowrap text-xs sm:text-sm font-semibold tracking-tight text-ink-2">
                {item}
              </span>
              <span className="text-cream text-xs select-none">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
