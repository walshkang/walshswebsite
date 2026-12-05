import React from "react";

export type ChassisMode = "01" | "02" | "03" | "04";

interface ModeOption {
  id: ChassisMode;
  label: string;
}

const MODES: ModeOption[] = [
  { id: "01", label: "01 // ENGINE" },
  { id: "02", label: "02 // THESIS" },
  { id: "03", label: "03 // DOSSIER" },
  { id: "04", label: "04 // FIELD LOG" },
];

export interface CommandDockProps {
  activeMode: ChassisMode;
  onModeChange: (mode: ChassisMode) => void;
}

export const CommandDock: React.FC<CommandDockProps> = ({
  activeMode,
  onModeChange,
}) => {
  return (
    <nav
      id="command-dock"
      aria-label="Chassis Mode Selector"
      className="w-full h-[36px] min-h-[36px] max-h-[36px] flex-none bg-surface-panel border-t border-border-hairline grid grid-cols-4 select-none z-30 box-border"
    >
      {MODES.map((mode) => {
        const isActive = activeMode === mode.id;
        return (
          <button
            key={mode.id}
            id={`dock-mode-${mode.id}`}
            type="button"
            aria-pressed={isActive}
            onClick={() => onModeChange(mode.id)}
            className={`relative h-full flex items-center justify-center px-1 sm:px-2 font-mono text-[9px] sm:text-[10px] md:text-[11px] font-medium tracking-tight sm:tracking-wider tabular-nums uppercase border-r border-border-hairline last:border-r-0 cursor-pointer select-none transition-none truncate after:absolute after:top-1/2 after:-translate-y-1/2 after:inset-x-0 after:h-[44px] after:content-[''] ${
              isActive
                ? "bg-ink-primary text-canvas-paper"
                : "bg-surface-panel text-ink-primary hover:bg-ink-primary hover:text-canvas-paper"
            }`}
          >
            <span className="truncate">{mode.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default CommandDock;
