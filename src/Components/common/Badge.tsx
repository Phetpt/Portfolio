import React from "react";
import { cn } from "@/utils/cn";
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    "cream" | "surface" | "subtle" | "emerald" | "amber" | "rose" | "outline";
  dot?: boolean;
  pulse?: boolean;
  icon?: React.ReactNode;
}
export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = "cream",
  dot = false,
  pulse = false,
  icon,
  children,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-0.5 rounded-full transition-colors select-none";
  const variants = {
    cream: "bg-cream/10 border border-cream/25 text-cream",
    surface: "bg-surface-2 border border-line text-ink-2",
    subtle: "bg-surface border border-line text-ink-3",
    emerald: "bg-emerald-500/10 border border-emerald-500/25 text-emerald-400",
    amber: "bg-amber-500/10 border border-amber-500/25 text-amber-500",
    rose: "bg-rose-500/10 border border-rose-500/25 text-rose-400",
    outline: "bg-transparent border border-line text-ink-2",
  };
  const dotColors = {
    cream: "bg-cream",
    surface: "bg-ink-3",
    subtle: "bg-ink-3",
    emerald: "bg-emerald-400",
    amber: "bg-amber-500",
    rose: "bg-rose-400",
    outline: "bg-cream",
  };
  return (
    <span className={cn(baseStyles, variants[variant], className)} {...props}>
      {dot && (
        <span className="relative flex h-2 w-2 shrink-0">
          {pulse && (
            <span
              className={cn(
                "motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full opacity-60",
                dotColors[variant],
              )}
            />
          )}
          <span
            className={cn(
              "relative inline-flex rounded-full h-2 w-2",
              dotColors[variant],
            )}
          />
        </span>
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
