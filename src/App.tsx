import React, { useState, useEffect } from "react";
import TopTelemetryRail from "./components/TopTelemetryRail";
import OperatingTheater from "./components/OperatingTheater";
import CommandDock, { ChassisMode } from "./components/CommandDock";
import MapTheater from "./components/MapTheater";
import DepartureMatrix from "./components/DepartureMatrix";
import { TelemetryEntry } from "./content/data/telemetry";

export const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<ChassisMode>("01");
  const [coordinates, setCoordinates] = useState<string>(
    "LAT 40.7484° N // LON 73.9857° W"
  );
  const [selectedEntry, setSelectedEntry] = useState<TelemetryEntry | null>(
    null
  );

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
      <TopTelemetryRail coordinates={coordinates} />

      {/* calc(100vh - 64px) Operating Theater with persistent MapLibre canvas & HUD */}
      <OperatingTheater>
        {/* Persistent WebGL MapLibre Canvas mounted permanently at z-index: 1 */}
        <MapTheater
          selectedEntry={selectedEntry}
          onCoordinateChange={setCoordinates}
        />

        {/* Departure Matrix HUD docked in bottom-right corner */}
        <DepartureMatrix
          activeEntryId={selectedEntry?.id}
          onSelectEntry={setSelectedEntry}
        />

        {/* Mode Overlay Indicator if not in 01 // ENGINE */}
        {activeMode !== "01" && (
          <div
            id="mode-overlay-notice"
            className="absolute top-3 left-3 z-10 px-2.5 py-1.5 bg-surface-panel border border-border-hairline font-mono text-[10px] text-ink-primary tracking-wider"
          >
            <span className="font-semibold text-ink-primary">
              [ MODE {activeMode} ACTIVE ]
            </span>
            <span className="text-ink-muted ml-2">
              DRAWER ARCHITECTURE (SPRINT 04)
            </span>
          </div>
        )}
      </OperatingTheater>

      {/* 36px Fixed Bottom Command Dock */}
      <CommandDock activeMode={activeMode} onModeChange={setActiveMode} />
    </main>
  );
};

export default App;