import React, { useState } from "react";
import { blueprints, Blueprint } from "../content/data/blueprints";

export interface ThesisPaneProps {
  onClose?: () => void;
  onNavigateToCaseStudy?: (slug: string) => void;
}

export const ThesisPane: React.FC<ThesisPaneProps> = ({ onClose }) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const totalScroll = el.scrollHeight - el.clientHeight;
    if (totalScroll > 0) {
      const progress = (el.scrollTop / totalScroll) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    }
  };

  return (
    <aside
      id="thesis-pane"
      aria-label="Mode 02: Thesis & GTM Blueprints"
      className="relative w-full h-full flex flex-col bg-canvas-paper border-r border-border-hairline z-10 box-border select-none overflow-hidden"
    >
      {/* 1px Mechanical Handle Bar for Mobile Snap Sheet */}
      <div
        id="thesis-handle-bar"
        role="button"
        tabIndex={0}
        onClick={onClose}
        aria-label="Snap sheet down // Return to Engine"
        className="md:hidden relative flex items-center justify-center w-full h-[18px] min-h-[18px] bg-surface-panel border-b border-border-hairline flex-none cursor-pointer after:absolute after:top-1/2 after:-translate-y-1/2 after:inset-x-0 after:h-[44px] after:content-['']"
      >
        <div className="w-10 h-[1px] bg-ink-muted pointer-events-none" />
      </div>

      {/* 28px Fixed Sub-Rail Header */}
      <div className="flex items-center justify-between h-[28px] min-h-[28px] max-h-[28px] px-3 bg-surface-panel border-b border-border-hairline font-mono text-[10px] text-ink-primary tracking-wider leading-none flex-none">
        <div className="flex items-center gap-2 truncate">
          <span className="font-semibold text-ink-primary truncate">
            [ 02 // THESIS: GTM BLUEPRINTS ]
          </span>
          <span className="text-ink-muted hidden sm:inline">
            // VALUE ARCHITECTURE
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <span className="tabular-nums text-ink-muted text-[9.5px]">
            {scrollProgress.toFixed(0)}% READ
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Return to Engine"
            className="relative flex items-center text-ink-primary hover:bg-ink-primary hover:text-canvas-paper px-1 py-0.5 tracking-wider transition-none cursor-pointer after:absolute after:top-1/2 after:-translate-y-1/2 after:inset-x-0 after:h-[44px] after:content-['']"
          >
            [ESC // MAP]
          </button>
        </div>
      </div>

      {/* Custom 1px Scroll Progress Indicator */}
      <div
        className="w-full h-[1px] bg-border-hairline relative flex-none"
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-[1px] bg-ink-primary transition-none"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Scrollable Single-Column Swiss Editorial Content */}
      <div
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-5 md:px-7 md:py-8 space-y-8 md:space-y-10 select-text font-sans text-ink-primary"
      >
        {/* Thesis Header Monograph */}
        <section className="space-y-3 max-w-[68ch]">
          <div className="font-mono text-[10px] uppercase text-signal-cobalt tracking-widest font-semibold">
            [ EDITORIAL STRATEGY // SYSTEM PERSPECTIVE ]
          </div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-ink-primary leading-snug">
            Engineering High-Friction GTM Systems for Institutional Scale
          </h1>
          <p className="font-sans text-xs sm:text-sm text-ink-secondary leading-relaxed">
            Enterprise software adoption fails not on technical capability, but on buying-center friction. When multiple institutional stakeholders—clinical directors, CFOs, cybersecurity auditors, and procurement committees—hold conflicting mandates, standard SaaS playbooks stall. The blueprints below document deterministic value architectures designed to align fragmented buying centers and convert technical utility into procurement-ready institutional contracts.
          </p>
        </section>

        {/* Hairline Separator */}
        <div className="border-t border-border-hairline" />

        {/* Blueprints Ledger */}
        <div className="space-y-12 max-w-[68ch]">
          {blueprints.map((blueprint: Blueprint, index: number) => {
            const indexStr = String(index + 1).padStart(2, "0");
            return (
              <article
                key={blueprint.slug}
                id={`blueprint-${blueprint.slug}`}
                className="space-y-5 border-b border-border-hairline pb-10 last:border-b-0"
              >
                {/* Monospace System Header */}
                <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted tracking-wider border-b border-border-hairline pb-1.5">
                  <span className="font-semibold text-ink-primary tabular-nums">
                    [ BLUEPRINT // {indexStr} ]
                  </span>
                  <span className="uppercase text-[9px] text-ink-muted">
                    {blueprint.slug}
                  </span>
                </div>

                {/* Blueprint Title */}
                <h2 className="text-base sm:text-lg font-semibold tracking-tight text-ink-primary leading-snug">
                  {blueprint.title}
                </h2>

                {/* Tags / Taxonomy */}
                <div className="flex flex-wrap gap-1.5">
                  {blueprint.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 border border-border-hairline font-mono text-[9.5px] uppercase tracking-wider text-ink-secondary bg-surface-panel"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Problem Statement */}
                <div className="space-y-1.5">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-ink-muted font-medium">
                    [ SYSTEM FRICTION // PROBLEM STATEMENT ]
                  </div>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {blueprint.problem}
                  </p>
                </div>

                {/* Frameworks & Mechanics */}
                <div className="space-y-2.5">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-ink-muted font-medium">
                    [ GTM FRAMEWORKS & VALUE ARCHITECTURE ]
                  </div>
                  <div className="space-y-2.5">
                    {blueprint.frameworks.map((fw: string, fwIdx: number) => (
                      <div
                        key={fwIdx}
                        className="flex items-start gap-3 p-3 bg-surface-panel border-l-2 border-border-hairline"
                      >
                        <span className="font-mono text-[10px] font-semibold text-ink-primary tabular-nums shrink-0 mt-0.5">
                          0{fwIdx + 1}
                        </span>
                        <p className="text-xs sm:text-sm text-ink-primary leading-relaxed">
                          {fw}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Validation Proof Box */}
                <div className="p-3 bg-surface-inset border border-border-hairline space-y-1">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-signal-cobalt font-semibold">
                    [ VALIDATION PROOF ]
                  </div>
                  <p className="font-mono text-[10.5px] text-ink-primary leading-normal">
                    {blueprint.proofLine}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default ThesisPane;
