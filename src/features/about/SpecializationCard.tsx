import { Layers, Server, Smartphone, Zap } from "lucide-react";
import type { coreFocusAreas } from "@/data/profile";
const icons = { Layers, Server, Smartphone, Zap };
export function SpecializationCard({
  area,
}: {
  area: (typeof coreFocusAreas)[number];
}) {
  const Icon = icons[area.icon];
  return (
    <div className="flex items-center bg-surface border border-line rounded-xl p-4 hover:border-cream/40 hover:bg-surface-2 transition-colors duration-200 group">
      <div className="flex items-start gap-3.5">
        <div className="p-2 rounded-lg bg-surface-2 border border-line group-hover:border-cream/40 transition-colors">
          <Icon size={18} className="text-cream shrink-0" aria-hidden="true" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink mb-1 tracking-tight">
            {area.title}
          </h3>

          <p className="text-[13px] text-ink-2 leading-relaxed">
            {area.description}
          </p>
        </div>
      </div>
    </div>
  );
}
