import React, { useMemo } from "react";
import {
  FileCode2,
  Check,
  AlertCircle,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { adrsList } from "@/data/adrs";
import { SectionHeader } from "@/Components/common/SectionHeader";
import { Badge } from "@/Components/common/Badge";
import { useADR } from "@/hooks/useADR";
export const ADRViewer: React.FC = () => {
  const { selectedADRId, selectADR } = useADR();
  const selectedADR = useMemo(
    () => adrsList.find((a) => a.id === selectedADRId) || adrsList[0],
    [selectedADRId],
  );

  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    let nextIndex: number;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      nextIndex = (currentIndex + 1) % adrsList.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      nextIndex = (currentIndex - 1 + adrsList.length) % adrsList.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = adrsList.length - 1;
    } else {
      return;
    }
    const nextADR = adrsList[nextIndex];
    if (nextADR) {
      selectADR(nextADR.id);
      const nextTab = document.getElementById(`tab-${nextADR.id}`);
      nextTab?.focus();
    }
  };
  if (!selectedADR)
    return (
      <section id="adrs" className="py-16 md:py-20">
        <p>No architecture decision records yet.</p>
      </section>
    );
  return (
    <section id="adrs" className="py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Engineering Notes"
          tagIcon={<FileCode2 size={14} />}
          title="Architecture Decision Records"
          gradientWord="Decision Records"
          subtitle="Why I chose each approach, what I considered, and the trade-offs involved."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            className="lg:col-span-4 flex flex-col gap-2.5 bg-surface border border-line rounded-2xl p-4 backdrop-blur-md"
            role="tablist"
            aria-orientation="vertical"
            aria-label="Architecture Decision Records"
          >
            {adrsList.map((adr, idx) => {
              const isActive = selectedADR.id === adr.id;
              return (
                <button
                  key={adr.id}
                  type="button"
                  onClick={() => selectADR(adr.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  tabIndex={isActive ? 0 : -1}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="adr-panel"
                  id={`tab-${adr.id}`}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream ${
                    isActive
                      ? "bg-cream/15 border-cream/50 text-ink shadow-sm shadow-cream/10"
                      : "bg-surface-2 border-line text-ink-3 hover:text-ink hover:border-cream/30"
                  }`}
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[11px] text-cream font-semibold uppercase">
                      {adr.id}
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {adr.title.split(":")[0]}
                    </span>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full ${isActive ? "bg-cream" : "bg-transparent"}`}
                  />
                </button>
              );
            })}
          </div>

          <div
            id="adr-panel"
            tabIndex={0}
            className="lg:col-span-8 bg-surface border border-line rounded-2xl p-6 sm:p-8 backdrop-blur-md flex flex-col gap-6 shadow-xl"
            role="tabpanel"
            aria-labelledby={`tab-${selectedADR.id}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="cream" icon={<CheckCircle2 size={13} />}>
                  Project: {selectedADR.projectId}
                </Badge>
                <span className="text-xs text-ink-3 font-mono">
                  ID: {selectedADR.id}
                </span>
              </div>
              <span className="font-mono text-xs text-cream font-semibold">
                {selectedADR.id} / RFC-Standard
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
              {selectedADR.title}
            </h3>

            <div className="flex flex-col gap-2">
              <div className="text-xs font-semibold font-mono uppercase tracking-wider text-ink-3">
                1. Context &amp; Problem Statement
              </div>
              <p className="text-sm text-ink-2 leading-relaxed bg-surface-2 border border-line p-4 rounded-xl">
                {selectedADR.context}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="text-xs font-semibold font-mono uppercase tracking-wider text-cream">
                2. Architectural Decision
              </div>
              <p className="text-sm text-ink font-medium leading-relaxed bg-cream/10 border border-cream/25 p-4 rounded-xl">
                {selectedADR.decision}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface-2 border border-line rounded-xl p-4 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-cream uppercase tracking-wider">
                  <Check size={14} />
                  <span>Positive Consequences &amp; Gains</span>
                </div>
                <ul className="space-y-2">
                  {selectedADR.consequencesPositive.map((c, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-2 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cream mt-2 shrink-0" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-surface-2 border border-line rounded-xl p-4 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 uppercase tracking-wider">
                  <AlertCircle size={14} />
                  <span>Trade-offs &amp; Operational Costs</span>
                </div>
                <ul className="space-y-2">
                  {selectedADR.consequencesNegative.map((c, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-2 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="text-xs font-semibold font-mono uppercase tracking-wider text-cream">
                3. Alternatives Evaluated &amp; Discarded
              </div>
              <ul className="space-y-2 bg-surface-2 border border-line p-4 rounded-xl">
                {selectedADR.alternativesConsidered.map((alt, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-ink-2"
                  >
                    <FileText size={14} className="text-cream shrink-0" />
                    <span>{alt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
