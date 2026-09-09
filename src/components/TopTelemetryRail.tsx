import React from "react";
import { trackEvent } from "../lib/analytics";

export interface TopTelemetryRailProps {
  coordinates?: string;
}

export const TopTelemetryRail: React.FC<TopTelemetryRailProps> = ({
  coordinates = "LAT 40.7484° N // LON 73.9857° W",
}) => {
  return (
    <header
      id="top-telemetry-rail"
      className="relative flex items-center justify-between w-full h-[28px] min-h-[28px] max-h-[28px] flex-none px-3 bg-surface-panel text-ink-primary border-b border-border-hairline font-mono text-[10px] leading-none select-none z-30 box-border"
    >
      {/* Left: System Runtime Status */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="font-medium tracking-wider text-ink-primary">
          [SYSTEM RUNTIME // OPERATIONAL]
        </span>
      </div>

      {/* Center: Dynamic Coordinates Readout */}
      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center tracking-widest text-ink-secondary tabular-nums pointer-events-none">
        <span>{coordinates}</span>
      </div>

      {/* Right: Quick Action Links & Emerald Status Indicator */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <nav aria-label="Quick Links" className="flex items-center gap-2">
          <a
            href="/Walsh-Kang-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("resume_click")}
            className="text-ink-primary hover:bg-ink-primary hover:text-canvas-paper px-1 py-0.5 tracking-wider transition-none cursor-pointer"
            title="Download Résumé PDF"
          >
            [RÉSUMÉ.PDF]
          </a>
          <a
            href="https://www.linkedin.com/in/walshkang"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("linkedin_click")}
            className="text-ink-primary hover:bg-ink-primary hover:text-canvas-paper px-1 py-0.5 tracking-wider transition-none cursor-pointer"
            title="LinkedIn Profile"
          >
            [LINKEDIN]
          </a>
          <a
            href="https://github.com/walshkang"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("github_click")}
            className="text-ink-primary hover:bg-ink-primary hover:text-canvas-paper px-1 py-0.5 tracking-wider transition-none cursor-pointer"
            title="GitHub Profile"
          >
            [GITHUB]
          </a>
        </nav>

        {/* 6px x 6px Emerald Status Indicator */}
        <div
          aria-label="Status: Operational"
          title="Status: Operational"
          className="w-[6px] h-[6px] min-w-[6px] min-h-[6px] bg-signal-emerald flex-shrink-0"
        />
      </div>
    </header>
  );
};

export default TopTelemetryRail;
