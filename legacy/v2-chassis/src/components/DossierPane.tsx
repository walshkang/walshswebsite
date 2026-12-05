import React from "react";
import { experiences, Experience } from "../content/data/experience";
import { projects, Project } from "../content/data/projects";
import Skills from "./Skills";
import { trackEvent } from "../lib/analytics";

export interface DossierPaneProps {
  onClose?: () => void;
  onOpenCaseStudy?: (slug: string) => void;
}

export const DossierPane: React.FC<DossierPaneProps> = ({
  onClose,
  onOpenCaseStudy,
}) => {
  return (
    <aside
      id="dossier-pane"
      aria-label="Mode 03: Dossier & Tabular Proof Ledger"
      className="relative w-full h-full flex flex-col bg-canvas-paper border-r border-border-hairline z-10 box-border select-none overflow-hidden"
    >
      {/* 1px Mechanical Handle Bar for Mobile Snap Sheet */}
      <div
        id="dossier-handle-bar"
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
            [ 03 // DOSSIER: LEDGER & CAPABILITIES ]
          </span>
          <span className="text-ink-muted hidden sm:inline">
            // TABULAR PROOF LEDGER
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <span className="tabular-nums text-ink-muted text-[9.5px] hidden sm:inline">
            {experiences.length} ROLES // {projects.length} PROJECTS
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

      {/* Scrollable Tabular Ledger Body */}
      <div className="flex-1 overflow-y-auto px-4 py-5 md:px-7 md:py-8 space-y-8 md:space-y-10 select-text font-sans text-ink-primary">
        {/* Intro Monograph Header */}
        <section className="space-y-2 max-w-[68ch]">
          <div className="font-mono text-[10px] uppercase text-signal-cobalt tracking-widest font-semibold">
            [ VERIFIED CAPABILITIES // EXPERIENCE LEDGER ]
          </div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-ink-primary">
            Institutional Career Timeline & Systems Inventory
          </h1>
          <p className="font-sans text-xs sm:text-sm text-ink-secondary leading-relaxed">
            A continuous audit of enterprise GTM engagements, technical implementations, and strategic advisory roles across commercial banking, institutional healthcare, and artificial intelligence startups.
          </p>
        </section>

        {/* Section 01: Career Timeline Ledger */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-border-hairline pb-1.5 font-mono text-[10px] text-ink-muted tracking-wider">
            <span className="font-semibold text-ink-primary">
              [ 01 // CAREER TIMELINE & INSTITUTIONS ]
            </span>
            <span className="tabular-nums">{experiences.length} STATIONS</span>
          </div>

          <div className="border border-border-hairline divide-y divide-border-hairline bg-surface-panel">
            {experiences.map((exp: Experience, idx: number) => (
              <div
                key={idx}
                className="p-4 space-y-2 hover:bg-surface-inset transition-none"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] font-semibold text-ink-primary">
                      {exp.role}
                    </span>
                    <span className="text-ink-muted text-xs">@</span>
                    <span className="text-xs sm:text-sm font-medium text-ink-primary">
                      {exp.company}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-ink-muted tabular-nums whitespace-nowrap">
                    {exp.date}
                  </span>
                </div>

                <p className="text-xs text-ink-secondary leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-1.5 py-0.5 border border-border-hairline bg-canvas-paper font-mono text-[9px] uppercase tracking-wider text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 02: Technical Project Inventory */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-border-hairline pb-1.5 font-mono text-[10px] text-ink-muted tracking-wider">
            <span className="font-semibold text-ink-primary">
              [ 02 // TECHNICAL PROOF INVENTORY ]
            </span>
            <span className="tabular-nums">{projects.length} SHIPPED ENGINES</span>
          </div>

          <div className="space-y-4">
            {projects.map((project: Project, idx: number) => (
              <div
                key={project.slug}
                id={`project-${project.slug}`}
                className="p-4 border border-border-hairline bg-surface-panel space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-border-hairline pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold text-signal-cobalt tabular-nums">
                      SYS-0{idx + 1} // {project.slug.toUpperCase()}
                    </span>
                    <span className="px-1.5 py-0.2 bg-canvas-paper border border-border-hairline font-mono text-[9px] uppercase text-ink-muted">
                      {project.tier}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                    {project.date}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-ink-primary tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                {project.outcomes && project.outcomes.length > 0 && (
                  <div className="space-y-1.5 bg-canvas-paper p-2.5 border border-border-hairline">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-ink-muted font-medium">
                      [ HIGH-WATER PROOF & OUTCOMES ]
                    </div>
                    <ul className="space-y-1">
                      {project.outcomes.map((outcome, oIdx) => (
                        <li
                          key={oIdx}
                          className="flex items-start gap-2 font-mono text-[10px] text-ink-primary tabular-nums"
                        >
                          <span className="text-signal-emerald">▸</span>
                          <span className="leading-snug">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border-hairline">
                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.2 border border-border-hairline font-mono text-[8.5px] uppercase tracking-wider text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[9.5px]">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("github_click", { project: project.slug })
                        }
                        className="text-ink-primary hover:bg-ink-primary hover:text-canvas-paper px-1 py-0.5 border border-border-hairline transition-none"
                      >
                        [GITHUB]
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className="text-signal-cobalt hover:bg-ink-primary hover:text-canvas-paper px-1 py-0.5 border border-border-hairline transition-none"
                      >
                        [LIVE DEMO]
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy?.(project.slug)}
                      className="bg-ink-primary text-canvas-paper hover:bg-surface-inset hover:text-ink-primary px-1.5 py-0.5 border border-border-hairline transition-none cursor-pointer"
                    >
                      [READ CASE STUDY // 04]
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 03: Skills Matrix */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-border-hairline pb-1.5 font-mono text-[10px] text-ink-muted tracking-wider">
            <span className="font-semibold text-ink-primary">
              [ 03 // GROWTH & VALUE STACK ]
            </span>
            <span>CORE COMPETENCIES</span>
          </div>

          <Skills />
        </section>

        {/* Section 04: Terminal Card [TRANSMIT // INBOUND] */}
        <section className="space-y-2 pt-4">
          <div
            id="transmit-inbound"
            className="p-5 bg-surface-panel border border-border-hairline space-y-4"
          >
            <div className="flex items-center justify-between border-b border-border-hairline pb-2 font-mono text-[10px]">
              <span className="font-semibold text-ink-primary">
                [ TRANSMIT // INBOUND ]
              </span>
              <div className="flex items-center gap-1.5 text-signal-emerald">
                <span className="w-1.5 h-1.5 bg-signal-emerald inline-block" />
                <span className="text-[9px] tracking-wider uppercase font-medium">
                  READY FOR DISPATCH
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-sans text-sm font-semibold text-ink-primary">
                Direct Inbound Communication Channels
              </div>
              <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                Open to Product Management, GTM Engineering, and Enterprise Strategy roles across NYC and remote environments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[10.5px]">
              <a
                href="mailto:walsh.w.kang@gmail.com"
                onClick={() => trackEvent("email_click")}
                className="flex items-center justify-between p-2.5 bg-canvas-paper border border-border-hairline text-ink-primary hover:bg-ink-primary hover:text-canvas-paper transition-none cursor-pointer"
              >
                <span>[EMAIL DIRECT]</span>
                <span className="text-[9.5px] truncate">walsh.w.kang@gmail.com</span>
              </a>

              <a
                href="/Walsh-Kang-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("resume_click")}
                className="flex items-center justify-between p-2.5 bg-canvas-paper border border-border-hairline text-ink-primary hover:bg-ink-primary hover:text-canvas-paper transition-none cursor-pointer"
              >
                <span>[VIEW RÉSUMÉ]</span>
                <span className="text-[9.5px]">WALSH-KANG.PDF</span>
              </a>

              <a
                href="https://www.linkedin.com/in/walshkang"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("linkedin_click")}
                className="flex items-center justify-between p-2.5 bg-canvas-paper border border-border-hairline text-ink-primary hover:bg-ink-primary hover:text-canvas-paper transition-none cursor-pointer"
              >
                <span>[LINKEDIN]</span>
                <span className="text-[9.5px]">/in/walshkang</span>
              </a>

              <a
                href="https://github.com/walshkang"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("github_click")}
                className="flex items-center justify-between p-2.5 bg-canvas-paper border border-border-hairline text-ink-primary hover:bg-ink-primary hover:text-canvas-paper transition-none cursor-pointer"
              >
                <span>[GITHUB]</span>
                <span className="text-[9.5px]">/walshkang</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </aside>
  );
};

export default DossierPane;
