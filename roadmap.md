# Swiss Cartographic Dispatch Chassis — Sprint Decomposition Roadmap

This runbook breaks down the overhaul into sequential, independently testable phases. Feed these prompts sequentially into your coding agents. Review and verify each sprint gate before advancing to the next.

---

## Sprint Index

- [x] **Sprint 00: Guardrail Pipeline & Branch Initialization**
- [x] **Sprint 01: CSS Token Primitives, Linter Config & Viewport Reset**
- [x] **Sprint 02: Viewport Chrome, Perimeter Rails & Crosshairs**
- [x] **Sprint 03: MapLibre Engine Base Layer & Departure Matrix**
- [x] **Sprint 04: Kinetic State Switchgear & Split Panes**
- [x] **Sprint 05: Mobile HUD & Responsive Snap Drawers**
- [x] **Sprint 06: Visual Regression & Performance QA**

---

## Sprint 01: CSS Token Primitives, Linter Config & Viewport Reset

### Objective
Establish the foundational CSS token layer, neutralize Tailwind radius/shadow/transition generators, configure ESLint import bans, and implement the absolute 100vw/100vh viewport reset.

### Sub-Tasks for Agents
1. **Task 1.1: Dependency Pruning & Font Setup**
   - Clean `package.json`: Remove unused Radix UI packages (`@radix-ui/*`), `cmdk`, `vaul`.
   - Install `@fontsource/inter` and `@fontsource/jetbrains-mono`.
   - Install `maplibre-gl` and `@types/maplibre-gl`.
2. **Task 1.2: Tailwind Core Plugin Neutralization**
   - In `tailwind.config.ts`, disable plugins:
     ```ts
     corePlugins: {
       borderRadius: false,
       boxShadow: false,
       transitionProperty: false,
     }
     ```
   - Map paper/carbon palette CSS variables into Tailwind colors.
3. **Task 1.3: Global CSS Reset & Tokens**
   - In `src/index.css`, establish root CSS custom properties from `AGENTS.md`.
   - Apply absolute viewport lock:
     ```css
     html, body {
       height: 100vh;
       height: 100dvh;
       width: 100vw;
       overflow: hidden;
       margin: 0;
       padding: 0;
       background-color: var(--canvas-paper);
       color: var(--ink-primary);
     }
     * {
       border-radius: 0px !important;
       box-shadow: none !important;
     }
     ```
4. **Task 1.4: Linter Guardrails**
   - In `eslint.config.js`, add rules disallowing imports from `@radix-ui/*` and `lucide-react`.

### Verification Gate
- [x] `npm run build` succeeds with zero errors.
- [x] Dev server renders a blank paper canvas (`#F4F2EC`) with zero body scrollbars in both desktop and mobile viewports.
- [x] Attempting to use `rounded-md` or `transition-all` generates no CSS rules.

---

## Sprint 02: Viewport Chrome, Perimeter Rails & Crosshairs

### Objective
Construct the mechanical viewport chrome: fixed 28px Top Telemetry Rail, fixed 36px Bottom Command Dock, and 1px perimeter rules with vertex crosshair intersections (`+`).

### Sub-Tasks for Agents
1. **Task 2.1: Top Telemetry Rail (`TopTelemetryRail.tsx`)**
   - Fixed height: 28px, border-bottom: `1px solid var(--border-hairline)`.
   - Left: `[SYSTEM RUNTIME // OPERATIONAL]` in 10px JetBrains Mono.
   - Center: Dynamic coordinate readout placeholder (`LAT 40.7484° N // LON 73.9857° W`).
   - Right: Quick-action links (`[RÉSUMÉ.PDF]`, `[LINKEDIN]`, `[GITHUB]`) and a 6px × 6px emerald status indicator (`#1C6B48`).
2. **Task 2.2: Bottom Command Dock (`CommandDock.tsx`)**
   - Fixed height: 36px, border-top: `1px solid var(--border-hairline)`.
   - 4 segmented mode selectors: `01 // ENGINE`, `02 // THESIS`, `03 // DOSSIER`, `04 // FIELD LOG`.
   - Active state: Instant 0ms color inversion (bg: `var(--ink-primary)`, text: `var(--canvas-paper)`).
3. **Task 2.3: Operating Theater Frame & Crosshairs**
   - Container height: `calc(100vh - 64px)`.
   - 10px monospace vertex crosshairs (`+`) positioned at outer frame corners with `color: var(--crosshair-color)`.

### Verification Gate
- [x] Rail heights are pixel-exact (28px and 36px).
- [x] Dock buttons invert colors instantly on hover and click with 0ms transition delay.
- [x] Crosshair vertices align precisely at border intersections.

---

## Sprint 03: MapLibre Engine Base Layer & Departure Matrix

### Objective
Mount the persistent MapLibre GL JS canvas inside the operating theater and mount the docked Departure Matrix in the bottom-right corner.

### Sub-Tasks for Agents
1. **Task 3.1: MapLibre Canvas Mounting (`MapTheater.tsx`)**
   - Mount MapLibre GL canvas at `z-index: 1`, filling 100% of the theater container.
   - Initialize centered on NYC (`[-73.985, 40.748]`) at zoom level 12.5.
   - Apply paper/carbon custom vector style (land `#F4F2EC`, waterways `#E2DFD6`, hairlines `#BCB8AA`).
   - Add tactical crosshair markers at institutional nodes (NYU Stern, Deloitte, Fiserv, Julius).
2. **Task 3.2: Departure Matrix HUD (`DepartureMatrix.tsx`)**
   - Fixed width: 380px, pinned to bottom-right corner of theater.
   - 1px hairlines: `border-top` and `border-left: 1px solid var(--border-hairline)`.
   - Background: `var(--surface-panel)` with `z-index: 5`.
   - Header: `[ DEPARTURE MATRIX // SYSTEM STATUS ]`.
   - Dense tabular monospace data populated from `src/content/data/projects.ts`:
     - `LINE`, `DESTINATION`, `STATUS`, `METRIC`.
3. **Task 3.3: Interactive Camera Jump**
   - Clicking a row in the Departure Matrix executes a camera `map.flyTo()` to the associated project coordinates with 0ms/snappy easing.

### Verification Gate
- [x] Map canvas renders smoothly and does not capture gestures meant for UI chrome.
- [x] Departure matrix displays correct project telemetry with `font-variant-numeric: tabular-nums`.
- [x] Selecting matrix rows triggers map camera repositioning.

---

## Sprint 04: Kinetic State Switchgear & Split Panes

### Objective
Build the 0ms keyboard switchgear (`1`–`4`, `Esc`), URL synchronizer, and split drawers for Thesis, Dossier, and Field Log without unmounting the map canvas.

### Sub-Tasks for Agents
1. **Task 4.1: State Machine & Keyboard Manager (`useChassisState.ts`)**
   - Manage active state: `'01' | '02' | '03' | '04'`.
   - Listen for global keystrokes: `'1'`, `'2'`, `'3'`, `'4'`, and `'Escape'`.
   - Sync state with URL path (`/`, `/thesis`, `/dossier`, `/log`) using HTML5 History API.
2. **Task 4.2: Mode 02 // Thesis Drawer (`ThesisPane.tsx`)**
   - Left 45% drawer (`border-right: 1px solid var(--border-hairline)`), right 55% map.
   - Render GTM frameworks & blueprints from `src/content/data/blueprints.ts`.
   - 68ch max line length, single-column Swiss typography, custom 1px progress indicator.
3. **Task 4.3: Mode 03 // Dossier Drawer (`DossierPane.tsx`)**
   - Left 55% drawer, right 45% map.
   - Two-column tabular ledger: Career timeline (`experience.ts`), project inventory (`projects.ts`), skills matrix (`Skills.tsx`).
   - Inbound transmitter card at the bottom (`[TRANSMIT // INBOUND]`).
4. **Task 4.4: Mode 04 // Field Log Reader (`FieldLogPane.tsx`)**
   - Full-width monograph view overlaying the theater.
   - Left index sidebar listing case study slugs (`src/content/projects/*.md`).
   - Distraction-free markdown reader with unadorned 1px hairline separators.

### Verification Gate
- [x] Toggling between `1`–`4` snaps layouts immediately (0ms transition) without reloading or flickering the MapLibre canvas.
- [x] Pressing `Esc` from any pane snaps back to `01 // ENGINE`.
- [x] Browser back/forward navigation updates active pane in sync with the URL.

---

## Sprint 05: Mobile HUD & Responsive Snap Drawers

### Objective
Adapt the locked mechanical chassis for mobile viewports (`<768px`) with `100dvh` sheets, accessible tap targets, and a collapsible telemetry drawer.

### Sub-Tasks for Agents
1. **Task 5.1: Mobile Viewport Lock & Geometry**
   - Ensure `height: 100dvh` prevents mobile browser address bar clipping.
   - Enforce 44px minimum hit targets on all top rail and bottom dock triggers.
2. **Task 5.2: Mobile Snap Sheets**
   - Replace dual-pane split on `<768px` with full-height snap sheets (`calc(100dvh - 64px)`).
   - Add a 1px mechanical handle bar at the top of the sheet.
3. **Task 5.3: Responsive Departure Matrix Drawer**
   - On mobile, collapse the 380px Departure Matrix into an expandable bottom HUD drawer in State 01.

### Verification Gate
- [x] Mobile viewports (tested at 375px and 390px) have zero horizontal overflow.
- [x] Bottom dock buttons are comfortably tapable with thumb reach.
- [x] Switching states on mobile slides up full-height sheet cleanly over the map.

---

## Sprint 06: Visual Regression & Performance QA

### Objective
Execute automated lint checks, pixel-diff regression tests, tabular font consistency checks, and WebGL memory leak verifications.

### Sub-Tasks for Agents
1. **Task 6.1: Tabular Geometry Check**
   - Verify all numbers in Departure Matrix and Dossier use `font-variant-numeric: tabular-nums` and retain alignment across dynamic data.
2. **Task 6.2: WebGL Context Longevity Check**
   - Inspect Chrome DevTools Memory / Performance monitor while cycling rapidly through states `1` → `2` → `3` → `4` → `1`. Confirm zero canvas context re-creations and no tile re-fetching.
3. **Task 6.3: Automated Build & Lint Verification**
   - Execute `npm run lint` and `npm run build`. Confirm 100% clean passes.

### Verification Gate
- [x] Tabular alignment and `font-variant-numeric: tabular-nums` verified across Departure Matrix, Dossier, and telemetry readouts.
- [x] WebGL canvas context persists across kinetic mode cycling (01 → 02 → 03 → 04 → 01) with zero context re-creations and 0ms instantaneous camera jumps.
- [x] Automated build and linter pass with 0 errors, 0 warnings, zero border-radius, zero box-shadows, and 0ms transitions (`npm run test:guardrails`, `npm run lint`, `npm run build`).
