# Mobile Sheet & Touch HUD

At narrow viewports (`< 768px`), the portfolio collapses into a single-row top HUD, a stacked zoom/`Live MTA`/`Layers` control cluster, and a draggable bottom sheet with horizontally scrollable project + `Reads` pills.

## Sub-features

- `mobile-hud` renders `#hud-nav` with `Walsh Kang`, `Resume →`, and `List` without horizontal clipping.
- `mobile-layers` exposes `#btn-mobile-layers` (`Layers ▾`) directly under `#mta-status` inside `.map-ctrl-wrap` with zero overlap against `#hud-nav` or `#project-drawer`.
- `mobile-peek-scroll` displays `.mobile-peek-pills` with a right-edge fade cue so scrolling reveals `Reads` and all 4 project pills.
- `mobile-sheet-snap` toggles `body.sheet-expanded` (`22dvh` ↔ `75dvh`) on `#sheet-handle` tap or vertical swipe (`> 28px`).
- `mobile-inspector` opens `#transit-card` cleanly between `#hud-nav` and the collapsed `#project-drawer` while closing `#layer-hud` and collapsing any expanded sheet.

## How to get to it (user POV)

- Open `http://127.0.0.1:8791/` at `375x812` mobile viewport.
- Scroll `.mobile-peek-pills` horizontally to tap `Last Mile`, `GradeLine`, `Acerca`, `AI Harness`, or `Reads`.
- Tap `#sheet-handle` (or drag up/down) to expand/collapse the bottom sheet.
- Tap `Layers ▾` under `#mta-status` to open `#layer-hud`, or tap a moving train dot in the visible map band.

## Driving it with browser subagent

Preconditions:

- `http://127.0.0.1:8791` is running and `doctor.mjs` passed with `"ok": true`.
- Viewport is set to `375x812`.

- **Control cluster non-overlap.** Load `http://127.0.0.1:8791/` at `375x812` and wait for `Live MTA`. Assert non-zero boxes for `#hud-nav`, `#mta-status`, `#btn-mobile-layers`, and collapsed `#project-drawer`, with `btnLayersRect.top >= mtaRect.bottom + 4` and `btnLayersRect.bottom < drawerRect.top`.
- **Mobile Layers.** Tap `#btn-mobile-layers`. Verify `#layer-hud.is-open` does not overlap `#hud-nav` or `#project-drawer`. Toggle a trunk pill, then tap `#btn-close-layers`.
- **Train tap & inspector positioning.** Tap a rendered live train in the open map band (`#hud-nav.bottom < y < #project-drawer.top`). Verify `#transit-card.is-open` populates `#tc-stops` and `#tc-proto`, `tcRect.top >= navRect.bottom`, and `tcRect.bottom <= drawerRect.top`. Capture a screenshot.
- **Peek pills scroll & Reads.** Close `#transit-card` via `#btn-close-tc`, scroll `.mobile-peek-pills` right so `Reads` is visible, tap `Reads`, and assert `#reads-list` opens and `body.sheet-expanded` activates (`Books I Keep Coming Back To` visible).

## Gotchas

- Opening `#transit-card` on mobile intentionally collapses an expanded sheet (`setSheet(false)`) and closes `#layer-hud` so overlays never collide inside `812px` height.
- Do not assert `Reads` is clickable without scrolling `.mobile-peek-pills` first; the 4 project pills fill the initial `375px` width by design.
- Switching between `List` and `Map` on mobile toggles `#btn-mobile-list` text (`List` ↔ `Map`) while `#btn-plain-view` remains hidden below `768px`.
