import React, { useState, useEffect } from "react";
import TopTelemetryRail from "./components/TopTelemetryRail";
import OperatingTheater from "./components/OperatingTheater";
import CommandDock, { ChassisMode } from "./components/CommandDock";

export const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<ChassisMode>("01");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore keystrokes if focused inside inputs, textareas, etc.
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      switch (e.key) {
        case "1":
          setActiveMode("01");
          break;
        case "2":
          setActiveMode("02");
          break;
        case "3":
          setActiveMode("03");
          break;
        case "4":
          setActiveMode("04");
          break;
        case "Escape":
          setActiveMode("01");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main
      id="chassis-root"
      className="w-screen h-screen max-h-[100dvh] flex flex-col bg-canvas-paper text-ink-primary overflow-hidden select-none"
    >
      {/* 28px Fixed Top Telemetry Rail */}
      <TopTelemetryRail />

      {/* calc(100vh - 64px) Operating Theater with 4 corner crosshairs */}
      <OperatingTheater>
        {/* Placeholder node center indicating operational state */}
        <div className="w-full h-full flex flex-col items-center justify-center font-mono text-[11px] text-ink-muted tracking-widest pointer-events-none">
          <span className="text-ink-secondary font-medium">
            [ OPERATING THEATER // {activeMode} ]
          </span>
          <span className="text-[10px] text-crosshair mt-1">
            NYC TACTICAL GRID // AWAITING ENGINE MAP MOUNT (SPRINT 03)
          </span>
        </div>
      </OperatingTheater>

      {/* 36px Fixed Bottom Command Dock */}
      <CommandDock activeMode={activeMode} onModeChange={setActiveMode} />
    </main>
  );
};

export default App;