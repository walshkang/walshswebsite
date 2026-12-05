import { useState, useEffect, useCallback } from "react";

export type ChassisMode = "01" | "02" | "03" | "04";

const MODE_TO_PATH: Record<ChassisMode, string> = {
  "01": "/",
  "02": "/thesis",
  "03": "/dossier",
  "04": "/log",
};

const getModeFromPathname = (pathname: string): ChassisMode => {
  const normalized = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (normalized === "/thesis" || normalized.startsWith("/thesis/")) {
    return "02";
  }
  if (normalized === "/dossier" || normalized.startsWith("/dossier/")) {
    return "03";
  }
  if (normalized === "/log" || normalized.startsWith("/log/")) {
    return "04";
  }
  return "01";
};

export interface ChassisStateReturn {
  activeMode: ChassisMode;
  setMode: (mode: ChassisMode) => void;
}

export function useChassisState(): ChassisStateReturn {
  const [activeMode, setActiveMode] = useState<ChassisMode>(() =>
    typeof window !== "undefined"
      ? getModeFromPathname(window.location.pathname)
      : "01"
  );

  const setMode = useCallback((mode: ChassisMode) => {
    setActiveMode(mode);
    if (typeof window !== "undefined") {
      const targetPath = MODE_TO_PATH[mode];
      const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
      if (currentPath !== targetPath) {
        window.history.pushState({ mode }, "", targetPath);
      }
    }
  }, []);

  // Sync state when browser back/forward navigation occurs
  useEffect(() => {
    const handlePopState = () => {
      const mode = getModeFromPathname(window.location.pathname);
      setActiveMode(mode);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Global keyboard shortcuts (1, 2, 3, 4, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore keystrokes when focused inside inputs, textareas, selects, or contenteditable elements
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement ||
        (e.target as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      // Ignore if modifier keys are active
      if (e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }

      switch (e.key) {
        case "1":
          setMode("01");
          break;
        case "2":
          setMode("02");
          break;
        case "3":
          setMode("03");
          break;
        case "4":
          setMode("04");
          break;
        case "Escape":
          setMode("01");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setMode]);

  return {
    activeMode,
    setMode,
  };
}

export default useChassisState;
