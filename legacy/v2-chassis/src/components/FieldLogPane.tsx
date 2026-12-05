import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { projects, Project } from "../content/data/projects";
import { trackEvent } from "../lib/analytics";

export interface FieldLogPaneProps {
  initialSlug?: string;
  onClose?: () => void;
}

export const FieldLogPane: React.FC<FieldLogPaneProps> = ({
  initialSlug,
  onClose,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    () => initialSlug || projects[0]?.slug || "last-mile"
  );

  const activeProject: Project | undefined =
    projects.find((p) => p.slug === selectedSlug) || projects[0];

  const handleSelectCaseStudy = (slug: string) => {
    setSelectedSlug(slug);
    trackEvent("case_study_click", { slug });
  };

  return (
    <article
      id="field-log-pane"
      aria-label="Mode 04: Field Log Monograph Reader"
      className="absolute inset-0 w-full h-full flex flex-col bg-canvas-paper z-20 box-border select-none overflow-hidden"
    >
      {/* 1px Mechanical Handle Bar for Mobile Snap Sheet */}
      <div
        id="fieldlog-handle-bar"
        role="button"
        tabIndex={0}
        onClick={onClose}
        aria-label="Snap sheet down // Return to Engine"
        className="md:hidden relative flex items-center justify-center w-full h-[18px] min-h-[18px] bg-surface-panel border-b border-border-hairline flex-none cursor-pointer after:absolute after:top-1/2 after:-translate-y-1/2 after:inset-x-0 after:h-[44px] after:content-['']"
      >
        <div className="w-10 h-[1px] bg-ink-muted pointer-events-none" />
      </div>

      {/* 28px Fixed Sub-Rail Header */}
      <header className="flex items-center justify-between h-[28px] min-h-[28px] max-h-[28px] px-3 bg-surface-panel border-b border-border-hairline font-mono text-[10px] text-ink-primary tracking-wider leading-none flex-none">
        <div className="flex items-center gap-2 truncate">
          <span className="font-semibold text-ink-primary truncate">
            [ 04 // FIELD LOG: TECHNICAL MONOGRAPHS ]
          </span>
          {activeProject && (
            <span className="text-ink-muted hidden sm:inline truncate">
              // {activeProject.slug.toUpperCase()}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <span className="tabular-nums text-ink-muted text-[9.5px] hidden md:inline">
            {projects.length} MONOGRAPHS CATALOGUED
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Return to Engine"
            className="relative flex items-center text-ink-primary hover:bg-ink-primary hover:text-canvas-paper px-1 py-0.5 tracking-wider transition-none cursor-pointer after:absolute after:top-1/2 after:-translate-y-1/2 after:inset-x-0 after:h-[44px] after:content-['']"
          >
            [ESC // ENGINE]
          </button>
        </div>
      </header>

      {/* Main Split Layout: Left Index Sidebar + Right Distraction-Free Reader */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Index Sidebar */}
        <nav
          id="field-log-sidebar"
          aria-label="Case Study Index"
          className="w-full md:w-[280px] md:min-w-[260px] md:max-w-[300px] flex-none border-b md:border-b-0 md:border-r border-border-hairline bg-surface-panel flex flex-col overflow-y-auto"
        >
          <div className="p-3 border-b border-border-hairline font-mono text-[10px] text-ink-muted uppercase tracking-widest flex items-center justify-between">
            <span>[ INDEX // CASE STUDIES ]</span>
            <span className="tabular-nums">0{projects.length}</span>
          </div>

          <div className="flex md:flex-col divide-x md:divide-x-0 md:divide-y divide-border-hairline overflow-x-auto md:overflow-x-visible">
            {projects.map((proj, idx) => {
              const isSelected = proj.slug === activeProject?.slug;
              return (
                <button
                  key={proj.slug}
                  id={`fieldlog-index-${proj.slug}`}
                  type="button"
                  onClick={() => handleSelectCaseStudy(proj.slug)}
                  aria-pressed={isSelected}
                  className={`flex-shrink-0 md:flex-shrink p-3 text-left transition-none cursor-pointer ${
                    isSelected
                      ? "bg-ink-primary text-canvas-paper"
                      : "bg-surface-panel text-ink-primary hover:bg-surface-inset"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[9px] mb-1">
                    <span
                      className={`font-semibold ${
                        isSelected ? "text-canvas-paper" : "text-signal-cobalt"
                      }`}
                    >
                      SYS-0{idx + 1}
                    </span>
                    <span
                      className={`tabular-nums ${
                        isSelected ? "text-canvas-paper" : "text-ink-muted"
                      }`}
                    >
                      {proj.date}
                    </span>
                  </div>

                  <div className="font-mono text-xs font-medium uppercase tracking-tight truncate">
                    {proj.title}
                  </div>

                  <div
                    className={`font-sans text-[11px] leading-snug line-clamp-2 mt-1 ${
                      isSelected ? "text-surface-inset" : "text-ink-muted"
                    }`}
                  >
                    {proj.tagline}
                  </div>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Right Reader Pane */}
        <main
          id="field-log-reader"
          className="flex-1 h-full overflow-y-auto p-4 sm:p-6 md:p-10 lg:p-14 select-text bg-canvas-paper"
        >
          {activeProject ? (
            <div className="max-w-[76ch] mx-auto space-y-8 font-sans text-ink-primary">
              {/* Monograph Header */}
              <div className="space-y-3 border-b border-border-hairline pb-6">
                <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted uppercase tracking-wider">
                  <span className="font-semibold text-signal-cobalt">
                    [ MONOGRAPH // {activeProject.slug.toUpperCase()} ]
                  </span>
                  <span className="tabular-nums">{activeProject.date}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-primary leading-tight">
                  {activeProject.title}
                </h1>

                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {activeProject.tagline}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 font-mono text-[10px]">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 border border-border-hairline bg-surface-panel text-ink-muted uppercase tracking-wider text-[9px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("github_click", {
                            project: activeProject.slug,
                          })
                        }
                        className="px-2 py-1 border border-border-hairline bg-surface-panel hover:bg-ink-primary hover:text-canvas-paper transition-none"
                      >
                        [VIEW SOURCE ON GITHUB]
                      </a>
                    )}
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        className="px-2 py-1 border border-border-hairline bg-signal-cobalt text-canvas-paper hover:bg-ink-primary transition-none"
                      >
                        [TRY THE LIVE DEMO]
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Monograph Markdown Body */}
              <div className="space-y-4 prose-swiss">
                {activeProject.caseStudyMd ? (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: ({ children }) => (
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink-primary mt-8 mb-4 border-b border-border-hairline pb-2">
                          {children}
                        </h2>
                      ),
                      h2: ({ children }) => (
                        <h3 className="text-base sm:text-lg font-mono uppercase tracking-wider font-semibold text-ink-primary mt-8 mb-3 border-b border-border-hairline pb-1 text-signal-cobalt">
                          {children}
                        </h3>
                      ),
                      h3: ({ children }) => (
                        <h4 className="text-sm font-semibold text-ink-primary mt-6 mb-2 uppercase tracking-wide font-mono">
                          {children}
                        </h4>
                      ),
                      p: ({ children }) => (
                        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed mb-4">
                          {children}
                        </p>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc pl-5 space-y-2 mb-4 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal pl-5 space-y-2 mb-4 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => (
                        <li className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {children}
                        </li>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-ink-primary">
                          {children}
                        </strong>
                      ),
                      code: ({ children }) => (
                        <code className="font-mono text-xs bg-surface-panel px-1.5 py-0.5 border border-border-hairline text-ink-primary">
                          {children}
                        </code>
                      ),
                      pre: ({ children }) => (
                        <pre className="bg-surface-panel border border-border-hairline p-4 overflow-x-auto my-4 font-mono text-xs text-ink-primary leading-normal">
                          {children}
                        </pre>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-2 border-border-hairline pl-4 my-4 font-sans italic text-ink-secondary">
                          {children}
                        </blockquote>
                      ),
                      hr: () => (
                        <hr className="border-t border-border-hairline my-8" />
                      ),
                      table: ({ children }) => (
                        <div className="overflow-x-auto my-6 border border-border-hairline">
                          <table className="w-full border-collapse font-mono text-xs">
                            {children}
                          </table>
                        </div>
                      ),
                      th: ({ children }) => (
                        <th className="border border-border-hairline bg-surface-panel px-3 py-2 text-left font-semibold text-ink-primary">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="border border-border-hairline px-3 py-2 text-ink-secondary tabular-nums">
                          {children}
                        </td>
                      ),
                    }}
                  >
                    {activeProject.caseStudyMd}
                  </ReactMarkdown>
                ) : (
                  <div className="p-4 bg-surface-panel border border-border-hairline font-mono text-xs text-ink-muted">
                    [ NO RAW MONOGRAPH CONTENT FOUND ]
                  </div>
                )}
              </div>

              {/* Hairline Footer */}
              <footer className="border-t border-border-hairline pt-6 flex items-center justify-between font-mono text-[10px] text-ink-muted">
                <span>SYSTEM SPECIFICATION // COMPLETE</span>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-ink-primary hover:bg-ink-primary hover:text-canvas-paper px-1.5 py-0.5 border border-border-hairline transition-none cursor-pointer"
                >
                  [RETURN TO MAP ENGINE]
                </button>
              </footer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full font-mono text-xs text-ink-muted">
              [ NO MONOGRAPH SELECTED ]
            </div>
          )}
        </main>
      </div>
    </article>
  );
};

export default FieldLogPane;
