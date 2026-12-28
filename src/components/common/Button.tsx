import React from "react";
import { cn } from "@/utils/cn";
type ButtonBaseProps = {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};
type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };
type ButtonAsAnchor = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
  };
type ButtonProps = ButtonAsButton | ButtonAsAnchor;
export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(
  (
    { className, variant = "primary", size = "md", icon, children, ...props },
    ref,
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 rounded-xl";
    const variants = {
      primary:
        "bg-cream text-[var(--color-selection-text)] not-disabled:hover:bg-cream-hi shadow-md font-semibold not-disabled:hover:shadow-cream/10 not-disabled:active:scale-[0.98]",
      secondary:
        "bg-surface border border-line text-ink not-disabled:hover:bg-surface-2 not-disabled:hover:border-cream/40 not-disabled:active:scale-[0.98]",
      outline:
        "bg-transparent border border-line text-ink-2 not-disabled:hover:text-ink not-disabled:hover:border-cream/50 not-disabled:hover:bg-surface-2/60",
      ghost:
        "bg-transparent text-ink-2 not-disabled:hover:text-ink not-disabled:hover:bg-surface-2/60",
    };
    const sizes = {
      sm: "text-xs px-3 py-1.5 gap-1.5",
      md: "text-sm px-4 py-2.5 gap-2",
      lg: "text-base px-5 py-3 gap-2.5",
    };
    const combinedClasses = cn(
      baseStyles,
      variants[variant],
      sizes[size],
      className,
    );
    if ("href" in props && props.href !== undefined) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={combinedClasses}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {icon && <span className="shrink-0">{icon}</span>}
          {children}
        </a>
      );
    }
    const { disabled, ...buttonProps } =
      props as React.ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        disabled={disabled}
        className={combinedClasses}
        {...buttonProps}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";
