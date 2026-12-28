import React from "react";
import { cn } from "@/utils/cn";
export interface SectionHeaderProps {
  tag?: string;
  tagIcon?: React.ReactNode;
  title: string;
  gradientWord?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  tag,
  tagIcon,
  title,
  gradientWord,
  subtitle,
  align = "left",
  className,
}) => {
  const isCentered = align === "center";
  return (
    <div
      className={cn(
        "mb-8 md:mb-12",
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

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink mb-3">
        {gradientWord ? (
          <>
            {title.split(gradientWord)[0]}
            <span className="bg-gradient-to-r from-cream via-cream-hi to-ink bg-clip-text text-transparent">
              {gradientWord}
            </span>
            {title.split(gradientWord)[1]}
          </>
        ) : title.endsWith(".") ? (
          title.slice(0, -1)
        ) : (
          title
        )}
        <span className="text-cream">.</span>
      </h2>

      {subtitle && (
        <p className="text-ink-2 text-base md:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
