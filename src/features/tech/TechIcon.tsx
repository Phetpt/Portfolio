import { useState } from "react";
import type { TechSkill } from "@/types/portfolio";
interface TechIconProps {
  skill: TechSkill;
  className?: string;
}
export function TechIcon({
  skill,
  className = "w-4 h-4 sm:w-5 sm:h-5",
}: TechIconProps) {
  const [failed, setFailed] = useState(false);
  if (skill.icon && !failed) {
    return (
      <img
        src={skill.icon}
        onError={() => setFailed(true)}
        alt=""
        aria-hidden="true"
        width={20}
        height={20}
        loading="lazy"
        decoding="async"
        className={`${className} object-contain shrink-0`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${className} inline-flex items-center justify-center font-mono text-[10px] text-ink-3`}
    >
      {skill.name.slice(0, 1)}
    </span>
  );
}
