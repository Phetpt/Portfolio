import React from "react";
import { cn } from "@/utils/cn";
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glass?: boolean;
}
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = true, glass = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-xl border border-line transition-all duration-200",
          glass ? "bg-surface/80 backdrop-blur-md" : "bg-surface",
          hover &&
            "hover:border-cream/40 hover:bg-surface-2 hover:shadow-xl hover:shadow-black/10",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
Card.displayName = "Card";
