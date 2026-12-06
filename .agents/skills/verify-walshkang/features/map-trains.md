# Interactive NYC Map & Live Trains

The default desktop view pairs an interactive MapLibre NYC map (four project pins, ambient curved subway tracks, and live 30fps gliding trains) with a frosted-glass project drawer, layer controls, hover tooltips, and an on-demand protobuf inspector.

## Sub-features

- `map-load` renders OpenFreeMap Positron tiles, 4 project pins, `L, ACE, NQRW` featured tracks, and `Live MTA` status with `0` console errors.
- `drawer-nav` switches between `#intro-overview`, the 4 project `<article>` views, `Reads`, and `Esc` / brand-home reset.
- `layers-filter` toggles project visibility, `Clean` vs `Topo / 3D`, and `Featured` / `All` / `Off` / individual trunk pills optimistically without overlapping `#mta-status`.
- `train-hover` enlarges a moving train via `feature-state` and opens `#train-tooltip` (`<Route> Train · <Direction> · <Next|At>: <Station>`).
- `train-inspect` opens bottom-right `#transit-card` on click with headsign, NYCT `trainId`, track, 25s refresh countdown, upcoming stops, and syntax-highlighted `FeedEntity` protobuf JSON.

## How to get to it (user POV)

- Open `http://127.0.0.1:8791/` at desktop width (`>= 768px`).
- Click project pills (`Last Mile`, `GradeLine`, `Acerca`, `AI Harness`), map pins (`<Project> project pin`), `Walsh Kang` (`#btn-home`), or `Reads` in the drawer footer.
- Click `Layers ▾` in `#hud-nav` to configure map style and subway trunks.
- Hover over or click any subway train dot along the tracks.

## Driving it with browser subagent

Preconditions:

- `http://127.0.0.1:8791` is running and `doctor.mjs` passed with `"ok": true`.
- Desktop viewport is `1440x900` (check both light and dark `prefers-color-scheme` when verifying contrast).

- **Initial load & pins.** Open `http://127.0.0.1:8791/`. Wait for `#mta-status-text` to read `Live MTA` and assert `0` console/page errors, non-zero canvas size, and all 4 project pins (`Last Mile project pin`, `GradeLine project pin`, `Acerca project pin`, `AI Harness project pin`) visible.
- **Drawer & home reset.** Click `AI Harness`, verify `Consulting AI Harness` appears in `#project-drawer`, click `Esc ✕` (`#btn-close-drawer`) to close `#project-drawer`, then click `Walsh Kang — return to overview` (`#btn-home`) and confirm `#intro-overview` is visible again.
- **Reads view.** Click `Reads` in `.drawer-footer` and verify `READING LIST · 3 BOOKS` renders exactly once inside `#project-drawer`.
- **Layers popover & optimistic UI.** Click `Layers ▾` (`#btn-layers`), verify `layerRect.top >= mtaRect.bottom + 4` (no overlap with `#mta-status`), toggle `BDFM` and `7`, and verify `.trunk-pill.is-on` toggles immediately and `#lh-note` updates.
- **Hover tooltip.** Move mouse over a rendered train in `trains-hit` (e.g. an `L`, `A`, or `N` train in Manhattan/Williamsburg). Verify `#train-tooltip.is-open` appears with non-zero bounding box, single route letter (`L Train · ...`, not `LL Train`), and visible train enlargement.
- **Protobuf inspector.** Click that train via `trains-hit`. Verify `#transit-card.is-open` opens with `tcRect.top >= layerRect.bottom + 4` (when `#layer-hud` is open), non-empty `#tc-dir`, `#tc-sub`, `#tc-refresh` countdown, `>= 1` `#tc-stops li` row, and `#tc-proto` populated with syntax-highlighted `FeedEntity` JSON containing `"entities"` and `"nyctTripDescriptor"`.
- **Proof.** Capture a screenshot showing the desktop map, live train dots, `#layer-hud`, and populated `#transit-card`.

## Gotchas

- MapLibre `"zoom"` expressions must stay at the top level of `"interpolate"` or `"step"`, never nested inside `"case"` (invalid expressions silently hide `trains-circle` and `trains-label` even while `trains-hit` still works).
- Rapidly clicking trunk pills aborts superseded `/api/trains` fetches cleanly via `AbortController`; do not confuse `net::ERR_ABORTED` on a cancelled prior fetch with an application error.
- Touch `pointerType === "touch"` deliberately suppresses `#train-tooltip` so tooltips don't stick over tapped pins.
- Wait for `#tc-proto` text to change from `Fetching decoded FeedEntity...` before asserting `nyctTripDescriptor`.
- Clicking a project pill flies and zooms into that neighborhood (`zoom: 13.6`–`14.1`), moving distant project pins off-screen; assert all 4 `[aria-label$="project pin"]` markers at initial overview zoom or after clicking `Reset` (`#btn-reset`), and check `.maplibregl-canvas` for non-zero canvas bounds.
