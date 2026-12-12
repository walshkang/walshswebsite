# Mobile Sheet & Touch HUD

At narrow viewports (`< 768px`), the portfolio renders a single-row `#hud-nav` (`W Walsh Kang` + `Experience`), a top-right `.map-ctrl-wrap` with unified `#btn-layers` and progressive `#btn-reset` (zoom `+`/`-` hidden), and a Pointer Events draggable bottom sheet (`#project-drawer`) with horizontally scrollable `.mobile-peek-pills`.

## Sub-features

- `mobile-hud` renders `#hud-nav` with `#btn-home` (`Walsh Kang`, `.brand-role` hidden) and `Experience` without horizontal overflow or clipping.
- `mobile-controls` hides `.ctrl-group` (`#btn-zoom-in`, `#btn-zoom-out`) below `768px`, shows compact `#btn-layers` (`Layers` + `.is-live` status dot; `.layers-live-prefix` hidden on mobile), keeps `#btn-reset` hidden until pan/zoom/pin focus, and displays `#mta-status` inside `#layer-hud`.
- `mobile-peek-header` hides `.sr-mobile-map` inside `#intro-overview h1` on mobile map mode (`< 768px`, not `body.plain`) so peek opens on `Strategy & Applied AI`, while `.mobile-peek-pills` (`Last Mile`, `GradeLine`, `Acerca`, `AI Harness`, `Reads`) renders un-squeezed (`flex: 0 0 auto`) with a right-edge fade.
- `mobile-sheet-drag` exposes sticky `>= 44px` `#sheet-handle` (`touch-action: none`) using Pointer Events (`18dvh`–`82dvh` live clamp, snapping to `clamp(110px,22dvh,184px)` vs `75dvh` at `45dvh` or `|dy| > 36px`), supports handle tap-to-toggle, and supports downward body pull-to-collapse when `body.sheet-expanded` and `drawer.scrollTop === 0`.
- `mobile-dismiss-and-inspector` collapses expanded sheet + closes `#layer-hud`/`#transit-card` on empty map click, and anchors `#transit-card` between `#hud-nav` and collapsed `#project-drawer`.

## How to get to it (user POV)

- Open `http://127.0.0.1:8791/` at `375x812` mobile viewport.
- Drag or tap `#sheet-handle`, pull down on the sheet body from scroll top, or tap empty map space above the sheet to collapse.
- Scroll `.mobile-peek-pills` horizontally to tap `Last Mile`, `GradeLine`, `Acerca`, `AI Harness`, or `Reads`.
- Tap `Layers` to open `#layer-hud` and inspect live feed status, or tap a moving train dot in the open map band.

## Driving it with browser subagent

Preconditions:

- `http://127.0.0.1:8791` is running and `doctor.mjs` passed with `"ok": true`.
- Viewport is set to `375x812`.

- **Initial HUD & mobile controls.** Load `http://127.0.0.1:8791/` at `375x812` and wait for `#btn-layers.is-live`. Assert `#hud-nav` renders only `Walsh Kang` and `Experience` with zero horizontal overflow, `.ctrl-group` (`#btn-zoom-in`, `#btn-zoom-out`) is `display: none` (`width === 0`), `#btn-reset` is `hidden`, `#intro-overview h1` visible text reads `Strategy & Applied AI` (`.sr-mobile-map` hidden), and `.mobile-peek-pills .pill` items are not squeezed narrower than their labels.
- **Pointer drag, pull-down & empty-map dismiss.** Drag `#sheet-handle` upward (`pointerdown` -> `pointermove` -> `pointerup`); assert `body.sheet-expanded` (`height >= 0.65 * 812`). Scroll top to `0` and drag downward on `#project-drawer` body (`dy > 36px`) to collapse back to peek (`height <= 0.30 * 812`). Tap `#sheet-handle` to expand again, then tap empty map space above the sheet (`y ~ 120px`) and assert `#project-drawer` collapses to peek.
- **Layers & progressive Reset.** Tap `#btn-layers`, confirm `#layer-hud.is-open` displays `#mta-status-text` (`Live MTA`) between `#hud-nav` and `#project-drawer`, toggle a trunk pill, then tap empty map space to dismiss `#layer-hud`. Tap a project pin (or pill), verify `#btn-reset` becomes visible, then tap `#btn-reset` and verify `#btn-reset` hides again.
- **Train inspector & Peek `Reads`.** Tap a moving train in the open map band (`nav.bottom < y < drawer.top`); assert `#transit-card.is-open` sits cleanly between `#hud-nav` and collapsed `#project-drawer` with `#tc-stops` and `#tc-proto`. Close `#transit-card`, scroll `.mobile-peek-pills` right to tap `Reads` (`#reads-list.is-active`, `body.sheet-expanded`), then verify `Text view` (`#btn-text-view`) <-> `← Map` (`#btn-map-return`) toggles cleanly with no nav clipping. Capture screenshots of peek + expanded states.

## Gotchas

- Opening `#transit-card` on mobile collapses an expanded sheet (`setSheet(false)`) and closes `#layer-hud` so overlays never collide inside `812px` height.
- Do not tap `Reads` if clipped past the right fade edge without scrolling `.mobile-peek-pills` first; verify `Reads` either fits cleanly or visibly peeks inside `.mobile-peek-pills` at `375px` (`min-height: 44px`).
- Keyboard `Enter`/`Space` on `#sheet-handle` uses `click` (`e.detail === 0`), whereas pointer taps resolve in `pointerup` so synthetic clicks never double-toggle.
