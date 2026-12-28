import { Card } from "@/components/common/Card";
interface ComingSoonCardProps {
  description: string;
  tablet: boolean;
  desktop: boolean;
}
export function ComingSoonCard({
  description,
  tablet,
  desktop,
}: ComingSoonCardProps) {
  return (
    <Card
      className={`hidden ${tablet ? "md:block" : ""} ${desktop ? "lg:block" : "lg:hidden"} cursor-default bg-surface/15 border-line/45 p-4 sm:p-5`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-bold tracking-tight text-ink-3/75">
          Coming Soon
        </h3>
        <span
          aria-hidden="true"
          className="rounded-full border border-line/60 bg-surface-2/25 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-ink-3/90"
        >
          SOON
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink-3/90">
        {description}
      </p>
      <span
        aria-hidden="true"
        className="mt-4 inline-block rounded-full border border-line/60 bg-surface-2/25 px-3 py-1 font-mono text-xs text-ink-3/90"
      >
        ???
      </span>
    </Card>
  );
}
