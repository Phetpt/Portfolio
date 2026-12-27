import type { TechSkill } from "@/types/portfolio";
import { useState } from "react";

const registry = { solidity: "S", nextjs: "N", prisma: "P", vercel: "V" };

export function TechIcon({ skill }: { skill: TechSkill }) {
  const [failed, setFailed] = useState(false);
  const fallback = skill.iconType
    ? registry[skill.iconType]
    : skill.name.slice(0, 1);

  if (!skill.icon || failed)
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-muted text-xs"
      >
        {fallback}
      </span>
    );
  return (
    <img
      src={skill.icon}
      alt=""
      aria-hidden="true"
      width="24"
      height="24"
      className="h-6 w-6 shrink-0"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
