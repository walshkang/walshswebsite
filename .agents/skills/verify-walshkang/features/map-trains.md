# Interactive NYC Map & Live Trains

The default desktop view pairs an interactive MapLibre NYC map (four project pins, ambient curved subway tracks, and live 30fps gliding trains) with a frosted-glass `#project-drawer`, progressive top-right controls (`+`/`-`, unified `Layers`, progressive `Reset`), `#layer-hud`, hover tooltips, and an on-demand protobuf inspector.

## Sub-features

- `map-load` renders OpenFreeMap Positron tiles, 4 project pins, `L, ACE, NQRW` featured tracks, `#btn-layers.is-live` (`Live MTA · Layers` on desktop `>= 768px`), `.live-telemetry-cue`, and `0` console errors.
- `drawer-nav` switches between `#intro-overview`, the 4 project `<article>` views, `#reads-list` (`Reads`), `#btn-drawer-back` (`<- All`), `#btn-close-drawer` (`✕`), `#btn-home` (`W Walsh Kang`), and empty-map click-to-dismiss.
- `layers-filter` opens `#layer-hud` (housing `#mta-status`) cleanly below `#map-ctrl-wrap`, toggling project pins, `Clean` vs `Topo / 3D`, and `Featured` / `All` / `Off` / individual trunk pills optimistically.
- `progressive-reset` reveals `#btn-reset` (`Reset`) after pan/zoom away from the default NYC view or selecting a project pin, and hides it again upon returning home.
- `train-hover` enlarges a moving train via `feature-state` and opens `#train-tooltip` (`<Route> Train · <Direction> · <Next|At>: <Station>`).
- `train-inspect` opens bottom-right `#transit-card` on click with headsign, NYCT `trainId`, track, 25s refresh countdown, upcoming stops, and syntax-highlighted `FeedEntity` protobuf JSON.
- `layer-recovery` runs idempotent `ensureSubwayLayers()` on `pageshow` (`persisted`), `webglcontextrestored`, and returning from `Text view`.

## How to get to it (user POV)

- Open `http://127.0.0.1:8791/` at desktop width (`>= 768px`).
- Click quick cards (`.overview-cards` `[data-jump]`) inside `#intro-overview`, map pins (`.proj-marker`), `← All`, `Reads` in `.drawer-footer`, `W Walsh Kang` (`#btn-home`), or empty map space.
- Click `Layers` in top-right `#map-ctrl-wrap` to inspect live feed status (`#mta-status`) and toggle map style or subway trunks.
- Hover over or click any subway train dot along the tracks.

## Driving it with browser subagent

Preconditions:

- `http://127.0.0.1:8791` is running and `doctor.mjs` passed with `"ok": true`.
- Desktop viewport is `1440x900` (check both light and dark `prefers-color-scheme` when verifying contrast).

- **Initial load & 2-item nav.** Open `http://127.0.0.1:8791/`. Wait for `#btn-layers.is-live`, assert `0` console/page errors, non-zero `.maplibregl-canvas`, `#hud-nav` showing only `#btn-home` (`W Walsh Kang`) and `Experience`, `#btn-reset` hidden, and all 4 `[aria-label$="project pin"]` markers visible.
- **Drawer, `← All`, empty-map dismiss & `Reset`.** Click `[data-jump="project-harness"]` (`Consulting AI Harness (2026)`), verify `Consulting AI Harness` appears in `#project-drawer`, `#btn-drawer-back` (`← All`) is visible, and `#btn-reset` reveals; click `#btn-drawer-back` to return to `#intro-overview`; click `Reads` in `.drawer-footer` (`#drawer-kicker` shows `READING LIST · 3 BOOKS`); click empty map space to close `#project-drawer` (`.is-closed`); click `#btn-home` to reopen `#intro-overview`; click `#btn-reset` to return to overview bounds and hide `#btn-reset`.
- **Layers popover & optimistic UI.** Click `#btn-layers`, verify `layerRect.top >= ctrlWrapRect.bottom + 4` and `#mta-status-text` reads `Live MTA` inside `#layer-hud .lh-head`, toggle `BDFM` and `7`, and verify `.trunk-pill.is-on` toggles immediately and `#lh-note` updates.
- **Hover tooltip.** Move mouse over a rendered train in `trains-hit` (e.g. an `L`, `A`, or `N` train). Verify `#train-tooltip.is-open` appears with non-zero bounding box, single route letter (`L Train · ...`), and visible train enlargement.
- **Protobuf inspector.** Click that train via `trains-hit` (`handleMapClick`). Verify `#transit-card.is-open` opens without colliding (`tcRect.top >= layerRect.bottom + 4` when `#layer-hud` stays open at `>= 710px` viewport height), non-empty `#tc-dir`, `#tc-sub`, `#tc-refresh` countdown, `>= 1` `#tc-stops li` row, and `#tc-proto` containing `"entities"` and `"nyctTripDescriptor"`.
- **Recovery check.** Navigate to `resume.html` (`Experience`) and back (`history.back()`), or enter `Text view` and click `← Map`; verify `window.__map.getLayer("subway-active")` renders `> 0` features via `window.__map.queryRenderedFeatures({ layers: ["subway-active"] })`.
- **Proof.** Capture a screenshot showing the desktop map, live train dots, `#layer-hud` or populated `#transit-card`, and `← All` / `#intro-overview`.

## Gotchas

- `window.__map` exposes the MapLibre instance as the documented inspection hook for Playwright (`getLayer`, `queryRenderedFeatures`, `project`). Do not query `window.map`, because `<div id="map">` binds `window.map` to the DOM element while the MapLibre instance lives in closure state.
- In headless SwiftShader Playwright runs (`waitForFunction`), always pass `{ polling: 200 }` (or `250`) rather than Playwright's default `polling: "raf"` when calling `window.__map.queryRenderedFeatures(...)`, and do not wait on `window.__map.loaded()` (30fps `trains` source `setData` updates keep `loaded()` false); calling `queryRenderedFeatures` at 60fps stalls SwiftShader `ReadPixels`.
- On desktop `< 710px` tall (`innerHeight < 710`), `onBeforeOpenCard` auto-closes `#layer-hud` when `#transit-card` opens so overlays never overlap vertically.
- Rapidly clicking trunk pills aborts superseded `/api/trains` fetches cleanly via `AbortController`; do not confuse `net::ERR_ABORTED` on a cancelled prior fetch with an application error.
- Touch `pointerType === "touch"` deliberately suppresses `#train-tooltip` so tooltips don't stick over tapped pins.
- Initial `#tc-proto` loading copy reads `Fetching decoded FeedEntity (<routeId>)…`; wait until JSON renders before asserting `nyctTripDescriptor`.
- Selecting a project flies and zooms into that neighborhood (`zoom: 13.6`–`14.1`), moving distant pins off-screen; assert all 4 project pins at initial overview zoom or after clicking `#btn-reset`.
