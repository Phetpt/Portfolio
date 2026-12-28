import { useId, useState } from "react";
import { FileText } from "lucide-react";
import { features } from "@/config/features";
import { resume } from "@/data/profile";
import { Button } from "./Button";

const styles = {
  navbar: {
    variant: "secondary",
    size: "sm",
    className: "hidden sm:inline-flex text-xs",
    iconSize: 14,
  },
  mobile: {
    variant: "primary",
    size: "md",
    className: "w-full justify-center text-xs",
    iconSize: 16,
  },
  hero: { variant: "outline", size: "lg", className: "", iconSize: 18 },
} as const;

interface ResumeButtonProps {
  placement: keyof typeof styles;
  onClick?: () => void;
}

export function ResumeButton({ placement, onClick }: ResumeButtonProps) {
  const tooltipId = useId();
  const [visible, setVisible] = useState(false);
  const { iconSize, ...style } = styles[placement];
  const props = {
    ...style,
    icon: <FileText size={iconSize} aria-hidden="true" />,
    children: placement === "navbar" ? "Resume" : "Download Resume (PDF)",
  };

  if (!features.resumeDownload) {
    return (
      <span
        className={`relative cursor-not-allowed rounded-xl focus-visible:outline-2 focus-visible:outline-cream ${placement === "navbar" ? "hidden sm:inline-flex" : placement === "mobile" ? "flex w-full" : "inline-flex"}`}
        tabIndex={0}
        role="button"
        aria-disabled="true"
        aria-label={props.children}
        aria-describedby={tooltipId}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setVisible(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setVisible(false);
        }}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") {
            event.currentTarget.focus();
            setVisible(true);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setVisible(false);
          if (event.key === " ") event.preventDefault();
        }}
      >
        <Button
          {...props}
          type="button"
          disabled
          aria-hidden="true"
          className={style.className + " pointer-events-none"}
        />
        <span
          id={tooltipId}
          role="tooltip"
          hidden={!visible}
          className={`absolute z-10 w-max max-w-[min(13rem,80vw)] text-center rounded-lg bg-ink text-bg text-xs leading-5 px-3 py-1.5 shadow-md ${placement === "navbar" ? "top-full right-0" : placement === "mobile" ? "bottom-full left-1/2 -translate-x-1/2" : "top-full right-0"}`}
        >
          Resume temporarily unavailable
        </span>
      </span>
    );
  }

  return (
    <Button
      {...props}
      href={resume.href}
      download={resume.filename}
      onClick={onClick}
    />
  );
}
