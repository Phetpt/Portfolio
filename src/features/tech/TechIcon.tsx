import React, { useState } from "react";
import type { CustomIconType, TechSkill } from "@/types/portfolio";
const iconPaths = {
  solidity:
    "M4.409 6.608L7.981.255l3.572 6.353H4.409zM8.411 0l3.569 6.348L15.552 0H8.411zm4.036 17.392l3.572 6.354 3.575-6.354h-7.147zm-.608-10.284h-7.43l3.715 6.605 3.715-6.605zm.428-.25h7.428L15.982.255l-3.715 6.603zM15.589 24l-3.569-6.349L8.448 24h7.141zm-3.856-6.858H4.306l3.712 6.603 3.715-6.603zm.428-.25h7.433l-3.718-6.605-3.715 6.605z",
  nextjs:
    "M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z",
  prisma:
    "M21.8068 18.2848L13.5528.7565c-.207-.4382-.639-.7273-1.1286-.7541-.5023-.0293-.9523.213-1.2062.6253L2.266 15.1271c-.2773.4518-.2718 1.0091.0158 1.4555l4.3759 6.7786c.2608.4046.7127.6388 1.1823.6388.1332 0 .267-.0188.3987-.0577l12.7019-3.7568c.3891-.1151.7072-.3904.8737-.7553s.1633-.7828-.0075-1.1454zm-1.8481.7519L9.1814 22.2242c-.3292.0975-.6448-.1873-.5756-.5194l3.8501-18.4386c.072-.3448.5486-.3996.699-.0803l7.1288 15.138c.1344.2856-.019.6224-.325.7128z",
  vercel: "m12 1.608 12 20.784H0Z",
} satisfies Record<CustomIconType, string>;

interface TechIconProps {
  skill: TechSkill;
  className?: string;
}
export const TechIcon: React.FC<TechIconProps> = ({
  skill,
  className = "w-4 h-4 sm:w-5 sm:h-5",
}) => {
  const [failed, setFailed] = useState(false);
  if (skill.iconType) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`${className} shrink-0 text-ink`}
        fill="currentColor"
      >
        <path d={iconPaths[skill.iconType]} />
      </svg>
    );
  }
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
};
