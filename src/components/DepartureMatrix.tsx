import React from "react";
import { departureEntries, TelemetryEntry } from "../content/data/telemetry";

export interface DepartureMatrixProps {
  activeEntryId?: string | null;
  onSelectEntry?: (entry: TelemetryEntry) => void;
}

export const DepartureMatrix: React.FC<DepartureMatrixProps> = ({
  activeEntryId,
  onSelectEntry,
}) => {
  return (
    <aside
      id="departure-matrix"
      aria-label="Departure Matrix Telemetry"
      className="absolute bottom-0 right-0 w-[380px] max-w-full bg-surface-panel border-t border-l border-border-hairline z-10 select-none flex flex-col pointer-events-auto"
    >
      {/* HUD Header */}
      <div className="flex items-center justify-between h-[28px] px-3 bg-surface-inset border-b border-border-hairline font-mono text-[10px] text-ink-primary tracking-wider leading-none">
        <span className="font-semibold text-ink-primary">
          [ DEPARTURE MATRIX // SYSTEM STATUS ]
        </span>
        <div className="flex items-center gap-2 text-ink-muted">
          <span className="tabular-nums">0{departureEntries.length} CHANNELS</span>
          <span
            className="w-1.5 h-1.5 bg-signal-emerald inline-block"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Tabular Header */}
      <div className="grid grid-cols-[88px_1fr_94px_80px] items-center px-3 py-1 bg-surface-panel border-b border-border-hairline font-mono text-[9px] text-ink-muted tracking-widest uppercase">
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
              className={`grid grid-cols-[88px_1fr_94px_80px] items-center px-3 py-1.5 text-left cursor-pointer transition-none ${
                isSelected
                  ? "bg-ink-primary text-canvas-paper"
                  : "bg-surface-panel text-ink-primary hover:bg-surface-inset"
              }`}
            >
              <span
                className={`font-medium tracking-tight truncate ${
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
    </aside>
  );
};

export default DepartureMatrix;
