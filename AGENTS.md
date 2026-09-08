# SYSTEM DIRECTIVE: CHASSIS // DERIVEE IMPLEMENTATION

## Spatial & Aesthetic Posture
- **Concept:** Modern Swiss Cartographic Atlas meets Federal Dispatch Chassis.
- **Positioning:** GTM Engineer & Product Strategist credibility engine (Walsh Kang).
- **Absolute Viewport Lock:** `100vw`, `100vh` (desktop) and `100dvh` (mobile). No body-level vertical page scrolling.
- **Visual Boundaries:** Strict 1px hairline rules (`var(--border-hairline)`), crosshair vertex intersections (`+`).

---

## Hard Negative Constraints (Automated Failure Conditions)
Every autonomous agent MUST satisfy these rules. Violating any rule will fail CI/linters:

1. **NEVER output `border-radius` greater than 0px.**
   - No rounded buttons, chips, cards, modals, or inputs. All corners are 90° razor-sharp.
2. **NEVER use CSS box shadows.**
   - `box-shadow: none` exclusively. Visual separation must rely strictly on 1px hairlines and tonal surface contrast.
3. **NEVER use `backdrop-filter: blur()` or frosted glass aesthetics.**
   - Surfaces are opaque paper or solid carbon.
4. **NEVER use easing animations or transition durations.**
   - `transition: 0ms` or `transition: none` exclusively. States snap instantly on switchgear toggle.
5. **NEVER import external UI component libraries.**
   - Do NOT import from `@radix-ui/*`, `shadcn/ui`, `material-ui`, `vaul`, or `cmdk`. Build from clean native semantic HTML primitives.
6. **NEVER use generic dark-slate defaults.**
   - No `#0f172a`, `#1e293b`, or Tailwind default grays. Use exclusively the tokenized Paper / Carbon palette.
7. **NEVER invent copy, metrics, or content.**
   - Pull all text from `src/content/data/` and `src/content/projects/*.md`.

---

## Core Architectural Invariants
1. **Persistent WebGL Map Canvas:**
   - MapLibre GL JS mounted permanently at `z-index: 1`.
   - Centered on NYC Tactical Grid (`[-73.985, 40.748]`) with offline vector/GeoJSON layers.
   - State swaps (01, 02, 03, 04) MUST modify CSS Grid/Flex layout without unmounting or reloading the map canvas.
2. **Kinetic State Switchgear:**
   - `01 // ENGINE`: 100% Map canvas + docked Departure Matrix.
   - `02 // THESIS`: Left 45% editorial drawer (`blueprints.ts`), right 55% map.
   - `03 // DOSSIER`: Left 55% ledger table (`experience.ts`, `projects.ts`, `Skills.tsx`), right 45% map.
   - `04 // FIELD LOG`: Full-screen distraction-free technical monograph reader (`src/content/projects/*.md`).
   - Keys `1`, `2`, `3`, `4` switch views instantly with 0ms transition. `Esc` returns to `01 // ENGINE`.
3. **URL & History Sync:**
   - Sync view state with URL query or path (`/thesis`, `/dossier`, `/log`) via HTML5 History API without page reload.
4. **Mobile Responsiveness (`<768px`):**
   - Lock viewport to `100dvh`.
   - States 02, 03, 04 snap up as full-height sheets (`calc(100dvh - 64px)`).
   - Departure matrix collapses into an expandable mobile drawer.
   - Minimum touch target hitboxes: 44px padded.

---

## Token Palette

```css
:root {
  /* Surfaces */
  --canvas-paper: #F4F2EC;
  --surface-panel: #EBE8E0;
  --surface-inset: #E2DFD6;

  /* Inks */
  --ink-primary: #141312;
  --ink-secondary: #42403B;
  --ink-muted: #6E6B63;

  /* Hairlines & Geometry */
  --border-hairline: #BCB8AA;
  --border-focus: #141312;
  --crosshair-color: #8C897F;

  /* Tactical Signals */
  --signal-vermillion: #D92B19;
  --signal-cobalt: #1B498F;
  --signal-emerald: #1C6B48;

  /* Typography */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, "SF Mono", monospace;
}
```

---

## Departure Matrix Telemetry Mapping

The Departure Matrix docked in the bottom-right corner maps live GTM data from `src/content/data/projects.ts` and `blueprints.ts`:

| Column | Header | Data Source | Format Example |
| :--- | :--- | :--- | :--- |
| Col 1 | `LINE` | Project/System Identifier | `SYS-01 // VAL` |
| Col 2 | `DESTINATION` | Target Buying Center / Enterprise Domain | `ENTERPRISE REV` |
| Col 3 | `STATUS` | Deployment status / Year | `ACTIVE // 2025` |
| Col 4 | `METRIC` | High-water mark validation proof | `+180% NRR` |

---

## Automated Guardrail Enforcement

Before marking any task complete, agents MUST run:
```bash
npm run lint
npm run build
```
- Verify zero build warnings or type errors.
- Confirm no element has `border-radius > 0` or CSS box-shadows.
- Confirm transitions run at `0ms`.
