import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  corePlugins: {
    borderRadius: false,
    boxShadow: false,
    transitionProperty: false,
  },
  theme: {
    extend: {
      colors: {
        // Surfaces
        "canvas-paper": "var(--canvas-paper)",
        "surface-panel": "var(--surface-panel)",
        "surface-inset": "var(--surface-inset)",
        paper: "var(--canvas-paper)",
        panel: "var(--surface-panel)",
        inset: "var(--surface-inset)",

        // Inks
        "ink-primary": "var(--ink-primary)",
        "ink-secondary": "var(--ink-secondary)",
        "ink-muted": "var(--ink-muted)",
        ink: {
          DEFAULT: "var(--ink-primary)",
          primary: "var(--ink-primary)",
          secondary: "var(--ink-secondary)",
          muted: "var(--ink-muted)",
        },

        // Hairlines & Geometry
        "border-hairline": "var(--border-hairline)",
        "border-focus": "var(--border-focus)",
        "crosshair-color": "var(--crosshair-color)",
        crosshair: "var(--crosshair-color)",

        // Tactical Signals
        "signal-vermillion": "var(--signal-vermillion)",
        "signal-cobalt": "var(--signal-cobalt)",
        "signal-emerald": "var(--signal-emerald)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
} satisfies Config;