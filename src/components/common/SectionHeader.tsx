import type React from "react";
import { cn } from "@/utils/cn";
interface SectionHeaderProps {
  tag?: string;
  tagIcon?: React.ReactNode;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}
export function SectionHeader({
  tag,
  tagIcon,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  return (
    <div
      className={cn(
        "mb-8 md:mb-10",
        isCentered
          ? "text-center mx-auto flex flex-col items-center"
          : "text-left",
        className,
      )}
    >
      {tag && (
        <div className="inline-flex items-center gap-2 font-mono text-xs text-cream uppercase tracking-widest mb-3 bg-cream/10 border border-cream/25 px-3 py-1 rounded-full">
          {tagIcon}
          <span>{tag}</span>
        </div>
      )}

      <h2 className="section-heading mb-3">
        {title}
        <span className="text-cream">.</span>
      </h2>

      {subtitle && (
        <p className="text-ink-2 text-base max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
