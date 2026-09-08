# Walsh Kang Portfolio — Design & Build Rules

Design reference for [walshswebsite](https://www.walshkang.com): a high-performance personal site embodying a **Modern Swiss Cartographic Atlas meets Federal Dispatch Chassis** for **GTM Engineer & Product Strategist** positioning.

**When docs conflict, code and shipped copy win over README.**

---

## 1. Product Intent & Spatial Posture

The site is a **mechanical credibility chassis**, not a generic landing page or consumer SaaS template. It fuses high-density information architecture, Swiss cartographic discipline, and federal dispatch hardware aesthetics.

### Spatial Posture
- **Absolute Viewport Lock:** `100vw`, `100vh` (desktop) and `100dvh` (mobile). Zero body-level vertical page scrolling.
- **Visual Boundaries:** Strict 1px hairline rules (`var(--border-hairline)`), crosshair vertex intersections (`+`).
- **Kinetic Switchgear:** Instant 0ms layout swaps across 4 operational states without unmounting the persistent WebGL map canvas.

---

## 2. Source of Truth (No Invented Content)

Pull all user-facing text from existing sources only:

| What | Where |
| :--- | :--- |
| Title, meta, JSON-LD | `index.html` |
| GTM Frameworks & Blueprints | `src/content/data/blueprints.ts` |
| Projects (slug, tier, tagline, tags, outcomes, URLs) | `src/content/data/projects.ts` |
| Case study body | `src/content/projects/*.md` (imported via `?raw` in `projects.ts`) |
| Career timeline & institutions | `src/content/data/experience.ts` |
| Skills inventory | `src/components/Skills.tsx` (inline arrays) |
| Analytics event names | `src/lib/analytics.ts` — only use defined `AnalyticsEvent` values |

### Hard Rules
- No placeholder lorem, no generic “portfolio” filler, no new product names or metrics.
- If it isn't in those files (or assets they reference), it doesn't appear in the UI.

### Terminology to Preserve
Use exact casing where shown:
- *GTM Engineer & Product Strategist*
- *go-to-market*
- *value architecture*
- *institutional adoption*
- *buying centers*
- *enterprise gtm blueprints*
- *technical validation*
- *growth & value stack*
- *about me*
- *View résumé*
- *Try the Live Demo*
- *View on GitHub*
- *View framework*
- *let's work together*

---

## 3. Information Architecture: The 4-State Kinetic Switchgear

Navigation operates via keyboard shortcuts (`1`–`4`, `Esc`) and the bottom command dock:

### `01 // ENGINE` (Primary Operating Theater)
- **100% Map Viewport:** Persistent MapLibre GL JS canvas rendering the NYC Tactical Grid.
- **Docked Departure Matrix:** Pinned to bottom-right corner (380px wide). Monospace tabular matrix tracking live project telemetry:
  - `LINE`: Project / System Identifier (e.g. `SYS-01 // VAL`)
  - `DESTINATION`: Target Enterprise / Buying Center
  - `STATUS`: Deployment date & status (`ACTIVE`, `DEPLOYED // 2024`)
  - `METRIC`: Core validation proof (`+180% NRR`, `$4.2M ARR`)
- **Reactive Jump:** Clicking any row triggers a camera `flyTo()` to the associated project node.

### `02 // THESIS` (Editorial Strategy Drawer)
- **Layout:** Left 45% drawer (`border-right: 1px solid var(--border-hairline)`), right 55% map.
- **Content:** GTM blueprints and enterprise positioning essays from `blueprints.ts`.
- **Typography:** 68ch max line length, single-column Swiss typography, custom 1px progress indicator.

### `03 // DOSSIER` (Tabular Proof Ledger)
- **Layout:** Left 55% drawer, right 45% map.
- **Content:** Two-column tabular ledger combining:
  - Career timeline & institutional affiliations (`experience.ts`)
  - Full project proof inventory (`projects.ts`)
  - Skills inventory (`Skills.tsx`)
  - Terminal card: `[TRANSMIT // INBOUND]` with direct contact and calendar endpoints.

### `04 // FIELD LOG` (Technical Monograph Reader)
- **Layout:** Full-width distraction-free monograph reader overlaying the theater.
- **Content:** Left index sidebar listing case study slugs, rendering raw Markdown files (`src/content/projects/*.md`) with unadorned 1px hairline rules.

---

## 4. Visual System & Design Tokens

### Token Palette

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

### Negative Constraints (Strict Invariants)
1. **0px Border Radius:** `border-radius: 0px !important;` on all elements. No rounded cards, chips, buttons, or inputs.
2. **No Box Shadows:** `box-shadow: none !important;` exclusively. Visual layering is achieved via hairlines and surface contrast.
3. **0ms Transitions:** `transition: 0ms` or `transition: none` exclusively. Panes snap instantaneously.
4. **No Frosted Glass:** `backdrop-filter: blur()` is strictly prohibited.
5. **No External Component Libraries:** Build from clean native HTML/SVG elements. No Radix, Shadcn, or Lucide defaults.

---

## 5. Viewport Chrome & Perimeter Geometry

- **Top Telemetry Rail:** Fixed 28px height, `border-bottom: 1px solid var(--border-hairline)`:
  - Left: `[SYSTEM RUNTIME // OPERATIONAL]` (10px JetBrains Mono)
  - Center: Dynamic coordinates readout (`LAT 40.7484° N // LON 73.9857° W`)
  - Right: Direct action links (`[RÉSUMÉ.PDF]`, `[LINKEDIN]`, `[GITHUB]`) and a 6px × 6px emerald pulse indicator (`#1C6B48`).
- **Bottom Command Dock:** Fixed 36px height, `border-top: 1px solid var(--border-hairline)`:
  - 4 mode triggers: `01 // ENGINE`, `02 // THESIS`, `03 // DOSSIER`, `04 // FIELD LOG`.
  - Active/hover state: Instant color inversion (background: `var(--ink-primary)`, text: `var(--canvas-paper)`).
- **Operating Theater:** Height `calc(100vh - 64px)`, relative container framed by 10px monospace vertex crosshairs (`+`) at the corners.

---

## 6. Cartographic Engine (MapLibre GL JS)

- **Canvas Placement:** Mounted persistently at `z-index: 1`, covering 100% of the operating theater.
- **Focal Hub:** NYC Tactical Grid centered at `[-73.985, 40.748]` at zoom 12.5.
- **Cartographic Styling:**
  - Landmass fill: `#F4F2EC`
  - Waterway fill: `#E2DFD6`
  - Road / grid hairlines: `1px solid #BCB8AA`
  - Transit lines: `#D92B19` (vermillion) and `#1B498F` (cobalt)
  - Tactical crosshair markers: NYU Stern (Washington Square), Deloitte (Midtown), Fiserv, Julius Education.
- **Data Source:** Offline, self-contained vector GeoJSON/PMTiles bundled in `public/` (zero external API keys or billable tokens).

---

## 7. Mobile Architecture (`<768px`)

- **Viewport Lock:** `100dvh` to eliminate mobile browser navigation bar clipping.
- **Touch Hitboxes:** Minimum 44px padded touch targets across all rail and dock triggers.
- **Full-Height Snap Sheets:** Modes 02, 03, and 04 snap up as full-height sheets (`calc(100dvh - 64px)`), completely covering the theater with a 1px mechanical handle bar.
- **Collapsible Departure Drawer:** In Mode 01 on mobile, the 380px Departure Matrix collapses into an expandable bottom drawer.

---

## 8. Automated Guardrails & Verification

Every pull request or task execution must satisfy:
1. `npm run lint` passes without disallowed utility classes or banned imports.
2. `npm run build` generates a clean TypeScript/Vite bundle.
3. DOM inspection confirms `border-radius: 0px` and `box-shadow: none` across all rendered nodes.
