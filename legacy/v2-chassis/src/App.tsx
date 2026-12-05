import React, { useState } from "react";
import TopTelemetryRail from "./components/TopTelemetryRail";
import OperatingTheater from "./components/OperatingTheater";
import CommandDock from "./components/CommandDock";
import MapTheater from "./components/MapTheater";
import DepartureMatrix from "./components/DepartureMatrix";
import ThesisPane from "./components/ThesisPane";
import DossierPane from "./components/DossierPane";
import FieldLogPane from "./components/FieldLogPane";
import { useChassisState } from "./hooks/useChassisState";
import { TelemetryEntry } from "./content/data/telemetry";

export const App: React.FC = () => {
  const { activeMode, setMode } = useChassisState();
  const [coordinates, setCoordinates] = useState<string>(
    "LAT 40.7484° N // LON 73.9857° W"
  );
  const [selectedEntry, setSelectedEntry] = useState<TelemetryEntry | null>(
    null
  );
  const [selectedCaseStudySlug, setSelectedCaseStudySlug] =
    useState<string>("last-mile");

  return (
    <main
      id="chassis-root"
      className="w-full max-w-[100vw] h-[100dvh] min-h-[100dvh] max-h-[100dvh] flex flex-col bg-canvas-paper text-ink-primary overflow-hidden select-none"
    >
      {/* 28px Fixed Top Telemetry Rail */}
      <TopTelemetryRail coordinates={coordinates} />

      {/* calc(100dvh - 64px) Operating Theater with persistent MapLibre canvas & kinetic switchgear drawers */}
      <OperatingTheater>
        {/* Mode 02 // THESIS Drawer: Left 45% on desktop, full-height snap sheet over map on mobile */}
        {activeMode === "02" && (
          <div
            id="drawer-thesis-container"
            className="absolute inset-0 w-full h-full z-10 md:relative md:inset-auto md:w-[45%] md:h-full flex-none"
          >
            <ThesisPane
              onClose={() => setMode("01")}
              onNavigateToCaseStudy={(slug) => {
                setSelectedCaseStudySlug(slug);
                setMode("04");
              }}
            />
          </div>
        )}

        {/* Mode 03 // DOSSIER Drawer: Left 55% on desktop, full-height snap sheet over map on mobile */}
        {activeMode === "03" && (
          <div
            id="drawer-dossier-container"
            className="absolute inset-0 w-full h-full z-10 md:relative md:inset-auto md:w-[55%] md:h-full flex-none"
          >
            <DossierPane
              onClose={() => setMode("01")}
              onOpenCaseStudy={(slug) => {
                setSelectedCaseStudySlug(slug);
                setMode("04");
              }}
            />
          </div>
        )}

        {/* Mode 04 // FIELD LOG Monograph Reader: Full-width overlay */}
        {activeMode === "04" && (
          <FieldLogPane
            initialSlug={selectedCaseStudySlug}
            onClose={() => setMode("01")}
          />
        )}

        {/* Persistent WebGL MapLibre Canvas: Always mounted and rendered at z-index: 1 */}
        <div
          id="theater-map-section"
          className={`h-full relative overflow-hidden transition-none w-full ${
            activeMode === "01"
              ? "flex-1"
              : activeMode === "02"
              ? "md:w-[55%] md:flex-1"
              : activeMode === "03"
              ? "md:w-[45%] md:flex-1"
              : "flex-1"
          }`}
        >
          <MapTheater
            selectedEntry={selectedEntry}
            onCoordinateChange={setCoordinates}
          />

          {/* Departure Matrix HUD: Docked in bottom-right corner or mobile expandable drawer during 01 // ENGINE */}
          {activeMode === "01" && (
            <DepartureMatrix
              activeEntryId={selectedEntry?.id}
              onSelectEntry={setSelectedEntry}
            />
          )}
        </div>
      </OperatingTheater>

      {/* 36px Fixed Bottom Command Dock */}
      <CommandDock activeMode={activeMode} onModeChange={setMode} />
    </main>
  );
};

export default App;