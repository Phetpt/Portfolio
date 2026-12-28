import { ResumeButton } from "@/components/common/ResumeButton";
interface MobileMenuProps {
  items: { id: string; label: string; href: string }[];
  activeSection: string;
  onClose: () => void;
}
export function MobileMenu({ items, activeSection, onClose }: MobileMenuProps) {
  return (
    <div
      id="mobile-navigation"
      role="navigation"
      aria-label="Mobile navigation"
      className="lg:hidden border-t border-line p-4 sm:p-5 flex flex-col gap-3 bg-surface/98 rounded-b-2xl animate-modal-slide max-h-[calc(100vh-5rem)] overflow-y-auto"
    >
      <div className="flex flex-col gap-1">
        {items.map((item, idx) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={onClose}
              aria-current={isActive ? "location" : undefined}
              className={`flex items-baseline justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "text-ink bg-surface-2 font-semibold"
                  : "text-ink-2 hover:text-cream hover:bg-surface-2/60"
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="text-[10px] font-mono text-ink-3"
              >
                0{idx + 1}
              </span>
            </a>
          );
        })}
      </div>

      <div className="pt-3 border-t border-line flex flex-col gap-2">
        <ResumeButton placement="mobile" onClick={onClose} />
      </div>
    </div>
  );
}
