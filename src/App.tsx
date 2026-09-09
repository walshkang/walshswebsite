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
      className="w-screen h-screen max-h-[100dvh] flex flex-col bg-canvas-paper text-ink-primary overflow-hidden select-none"
    >
      {/* 28px Fixed Top Telemetry Rail */}
      <TopTelemetryRail coordinates={coordinates} />

      {/* calc(100vh - 64px) Operating Theater with persistent MapLibre canvas & kinetic switchgear drawers */}
      <OperatingTheater>
        {/* Mode 02 // THESIS Drawer: Left 45% */}
        {activeMode === "02" && (
          <div
            id="drawer-thesis-container"
            className="w-full md:w-[45%] h-full flex-none z-10"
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

        {/* Mode 03 // DOSSIER Drawer: Left 55% */}
        {activeMode === "03" && (
          <div
            id="drawer-dossier-container"
            className="w-full md:w-[55%] h-full flex-none z-10"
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

        {/* Persistent WebGL MapLibre Canvas: Always mounted at z-index: 1 */}
        <div
          id="theater-map-section"
          className={`h-full relative overflow-hidden transition-none ${
            activeMode === "01"
              ? "w-full flex-1"
              : activeMode === "02"
              ? "hidden md:block md:w-[55%] md:flex-1"
              : activeMode === "03"
              ? "hidden md:block md:w-[45%] md:flex-1"
              : "w-full flex-1"
          }`}
        >
          <MapTheater
            selectedEntry={selectedEntry}
            onCoordinateChange={setCoordinates}
          />

          {/* Departure Matrix HUD: Docked in bottom-right corner during 01 // ENGINE */}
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