import React, { useState } from "react";
import { departureEntries, TelemetryEntry } from "../content/data/telemetry";

export interface DepartureMatrixProps {
  activeEntryId?: string | null;
  onSelectEntry?: (entry: TelemetryEntry) => void;
}

export const DepartureMatrix: React.FC<DepartureMatrixProps> = ({
  activeEntryId,
  onSelectEntry,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  return (
    <aside
      id="departure-matrix"
      aria-label="Departure Matrix Telemetry"
      className="absolute bottom-0 left-0 right-0 md:left-auto md:right-0 w-full md:w-[380px] max-w-full bg-surface-panel border-t md:border-l border-border-hairline z-10 select-none flex flex-col pointer-events-auto"
    >
      {/* 1px Mechanical Handle Bar for Mobile HUD Drawer */}
      <div
        id="matrix-drawer-handle"
        role="button"
        tabIndex={0}
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-label={
          isExpanded
            ? "Collapse departure matrix drawer"
            : "Expand departure matrix drawer"
        }
        className="md:hidden relative flex items-center justify-center w-full h-[18px] min-h-[18px] bg-surface-panel border-b border-border-hairline flex-none cursor-pointer after:absolute after:top-1/2 after:-translate-y-1/2 after:inset-x-0 after:h-[44px] after:content-['']"
      >
        <div className="w-10 h-[1px] bg-ink-muted pointer-events-none" />
      </div>

      {/* HUD Header Bar / Mobile Toggle Trigger */}
      <div
        onClick={() => setIsExpanded((prev) => !prev)}
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        aria-label="Toggle departure matrix telemetry drawer"
        className="flex items-center justify-between h-[32px] md:h-[28px] px-3 bg-surface-inset border-b border-border-hairline font-mono text-[10px] text-ink-primary tracking-wider leading-none cursor-pointer md:cursor-default relative after:absolute after:top-1/2 after:-translate-y-1/2 after:inset-x-0 after:h-[44px] after:content-[''] md:after:hidden"
      >
        <div className="flex items-center gap-1.5 truncate mr-2">
          <span className="font-semibold text-ink-primary truncate">
            [ DEPARTURE MATRIX // SYSTEM STATUS ]
          </span>
        </div>
        <div className="flex items-center gap-2 text-ink-muted flex-shrink-0">
          <span className="tabular-nums">0{departureEntries.length} CHANNELS</span>
          <span
            className="w-1.5 h-1.5 bg-signal-emerald inline-block"
            aria-hidden="true"
          />
          <span className="font-semibold text-ink-primary md:hidden ml-1">
            {isExpanded ? "[-]" : "[+]"}
          </span>
        </div>
      </div>

      {/* Collapsible Drawer Content: Always visible on desktop (md:flex), toggleable on mobile */}
      <div className={`${isExpanded ? "flex" : "hidden"} md:flex flex-col`}>
        {/* Tabular Header */}
        <div className="grid grid-cols-[76px_1fr_80px_68px] sm:grid-cols-[88px_1fr_94px_80px] items-center px-3 py-1 bg-surface-panel border-b border-border-hairline font-mono text-[9px] text-ink-muted tracking-widest uppercase">
          <span>LINE</span>
          <span>DESTINATION</span>
          <span>STATUS</span>
          <span className="text-right">METRIC</span>
        </div>

        {/* Telemetry Rows */}
        <div className="flex flex-col max-h-[220px] overflow-y-auto divide-y divide-border-hairline font-mono text-[10px]">
          {departureEntries.map((entry) => {
            const isSelected = activeEntryId === entry.id;
            return (
              <button
                key={entry.id}
                id={`matrix-row-${entry.id}`}
                type="button"
                onClick={() => onSelectEntry?.(entry)}
                aria-pressed={isSelected}
                title={`Jump to ${entry.line} (${entry.nodeLabel})`}
                className={`grid grid-cols-[76px_1fr_80px_68px] sm:grid-cols-[88px_1fr_94px_80px] items-center px-3 py-2 sm:py-1.5 text-left cursor-pointer transition-none relative after:absolute after:inset-0 after:min-h-[44px] sm:after:hidden ${
                  isSelected
                    ? "bg-ink-primary text-canvas-paper"
                    : "bg-surface-panel text-ink-primary hover:bg-surface-inset"
                }`}
              >
                <span
                  className={`font-medium tracking-tight truncate tabular-nums ${
                    isSelected ? "text-canvas-paper" : "text-ink-primary"
                  }`}
                >
                  {entry.line}
                </span>
                <span
                  className={`truncate pr-1 tracking-tight text-[9.5px] ${
                    isSelected ? "text-canvas-paper" : "text-ink-secondary"
                  }`}
                >
                  {entry.destination}
                </span>
                <span
                  className={`truncate tabular-nums text-[9.5px] ${
                    isSelected ? "text-canvas-paper" : "text-ink-muted"
                  }`}
                >
                  {entry.status}
                </span>
                <span
                  className={`text-right tabular-nums font-medium tracking-tight ${
                    isSelected ? "text-canvas-paper" : "text-signal-cobalt"
                  }`}
                >
                  {entry.metric}
                </span>
              </button>
            );
          })}
        </div>

        {/* Footer Rail */}
        <div className="flex items-center justify-between px-3 py-1 bg-surface-panel border-t border-border-hairline font-mono text-[9px] text-ink-muted">
          <span>SELECT ROW TO ENGAGE CAMERA JUMP</span>
          <span className="tabular-nums">0MS SNAP</span>
        </div>
      </div>
    </aside>
  );
};

export default DepartureMatrix;
