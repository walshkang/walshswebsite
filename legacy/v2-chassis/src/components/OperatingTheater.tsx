import React from "react";

export interface OperatingTheaterProps {
  children?: React.ReactNode;
}

export const OperatingTheater: React.FC<OperatingTheaterProps> = ({ children }) => {
  return (
    <section
      id="operating-theater"
      className="relative w-full h-[calc(100dvh-64px)] min-h-[calc(100dvh-64px)] max-h-[calc(100dvh-64px)] flex-1 overflow-hidden bg-canvas-paper border-x border-border-hairline select-none box-border"
    >
      {/* Monospace Vertex Crosshairs (+) at Outer Frame Corners */}
      <div
        id="crosshair-tl"
        aria-hidden="true"
        className="absolute top-0 left-0 w-[10px] h-[10px] flex items-center justify-center font-mono text-[10px] leading-none text-crosshair select-none pointer-events-none z-20"
      >
        +
      </div>

      <div
        id="crosshair-tr"
        aria-hidden="true"
        className="absolute top-0 right-0 w-[10px] h-[10px] flex items-center justify-center font-mono text-[10px] leading-none text-crosshair select-none pointer-events-none z-20"
      >
        +
      </div>

      <div
        id="crosshair-bl"
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[10px] h-[10px] flex items-center justify-center font-mono text-[10px] leading-none text-crosshair select-none pointer-events-none z-20"
      >
        +
      </div>

      <div
        id="crosshair-br"
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[10px] h-[10px] flex items-center justify-center font-mono text-[10px] leading-none text-crosshair select-none pointer-events-none z-20"
      >
        +
      </div>

      {/* Main Content Area (persistent MapLibre canvas and split drawers mounted here) */}
      <div className="relative w-full h-full flex overflow-hidden">
        {children}
      </div>
    </section>
  );
};

export default OperatingTheater;
