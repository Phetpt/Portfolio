import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-line transition duration-200 bg-surface/80 backdrop-blur-md",
        className,
      )}
      {...props}
    />
  );
}
