# walshkang.com — Implementation & QA Roadmap

**Current Position:** All phases (Phases 1–7) are complete! `https://www.walshkang.com` is live on Cloudflare Workers (`33ab75a9`), WAF rate limiting is active (`429` on `/api/trains` burst), and apex `walshkang.com` `301`-redirects to `https://www.walshkang.com`.

---

## Completed Milestones

- [x] **v2 Foundation (`9ed8088`):** Two-page static architecture (`index.html` + `resume.html`), MapLibre GL JS v5.24.1 + Positron tiles, `Plain View`, `Copy as Markdown`, `1`-page `@media print` resume.
- [x] **Copy Overhaul, Project 04 & Phases 1–2 (`59e5ec5`):** Canonical `Strategy & Applied AI` / `walsh@walshkang.com` identity, Project 04 (`Consulting AI Harness`), `Reads` drawer, `llms.txt`, `scripts/build-gtfs.mjs` (`data/mta-tracks.geojson`, `data/mta-segments.json`), compiled static `nyct-v2` protobuf decoder (`worker/lib/nyct-proto.js`), Cloudflare Workers Static Assets (`wrangler.toml`, `scripts/stage-site.mjs`), and desktop/mobile layout fixes.
- [x] **Phases 3–4 Live Trains & Protobuf Inspector (`739ff1f`):** Extracted modular `trains.js` (`promoteId: "tripId"`, curved `cumDist` 30fps gliding, `STOPPED_AT` holding, `16px` `trains-hit` targets, `#train-tooltip`, bottom-right `#transit-card` syntax-highlighted `FeedEntity` inspector with 25s refresh countdown) and added `lastStopId` to `worker/index.js`.
- [x] **Verification Harness (`.agents/skills/verify-walshkang/`):** Created `verify-walshkang` (`SKILL.md`, `scripts/doctor.mjs`, `scripts/verify-agent-surface.mjs`, and 4 feature recipes covering desktop map, mobile sheet, recruiter resume/print, and agent zero-JS/API contracts) and proved it end-to-end against `wrangler dev`.
- [x] **Adversarial Stress Test (`/interrogate`):** Ran 3 parallel adversaries (`inherit`, `pro`, `pro` in isolated workspaces) and independently verified 16 reproducible bugs across deployment parity, Worker caching/security, `trains.js` state transitions, WCAG AA contrast, responsive collisions, `Walsh-Kang-Resume.pdf`, `Copy as Markdown`, and zero-JS controls.
- [x] **Phase 5 Remediation & Regression Verification:** Fixed all 16 verified findings across `.github/workflows/deploy.yml`, `Walsh-Kang-Resume.pdf`, `worker/index.js`, `trains.js`, `index.html`, and `resume.html`, and verified every fix live against `wrangler dev` and `verify-walshkang`.
- [x] **Pre-Phase 6 UX, Navigation & Routing Pass (`40c5519`):** Implemented Pointer Events draggable mobile bottom sheet, empty-map click-to-dismiss, idempotent `ensureSubwayLayers()` + `pageshow` (`bfcache`) recovery, 2-item `#hud-nav` (`W Walsh Kang` + `Experience`) with unified `Layers` pill, progressive `Reset`, `← All` drawer back button, `Text view` in drawer footer, mobile `Strategy & Applied AI` header cleanup, and `wrangler.toml` `html_handling = "none"` direct `200 OK` routing for `/`, `/resume`, `/resume.html`, and `/index.html`.
- [x] **Phase 6 Cleanup, Verification Sync & Polish (`11f22fe`, `bfb9a9d`):** Ran `/no-comments`, `/unslop`, `/no-prose`, `/maintain-verification-skill`, `/reflect`, and `/create-formal-verification-skill` (`.agents/skills/verify-invariants/`), plus final pre-cutover `Live MTA · Layers`, `.live-telemetry-cue`, drawer padding, mobile `Reads` peek, 1-page `@media print` bullet alignment, regenerated `Walsh-Kang-Resume.pdf`, and voice copy pass.
- [x] **Phase 7 Cloudflare Workers Production Cutover (`www.walshkang.com`):** Onboarded `walshkang.com` DNS from Porkbun to Cloudflare (`magnolia` / `owen`), set SSL Full (strict), deployed WAF rate limiting (`30 req / 10s` -> `429`), bound `www.walshkang.com` custom domain (`33ab75a9`) with `workers_dev` disabled, configured `301` apex redirect (`walshkang.com` -> `www.walshkang.com`), and verified live end-to-end across desktop/mobile/API/WAF.

---

## Next Up

### Phase 5 (Completed): Remediate Verified `/interrogate` Findings (`/poteto-mode` + `/arena` + `/blast-radius`)
Fixed the 16 proven defects without breaking `Plain View`, 1-page `@media print`, or `Scheduled` fallback:

1. **Deployment & Asset Parity:**
   - Add `trains.js` to `.github/workflows/deploy.yml` (or run `node scripts/stage-site.mjs`) so GitHub Pages stops 404ing `trains.js`.
   - Regenerate `Walsh-Kang-Resume.pdf` to match `resume.html` (`Deloitte Consulting LLP — Senior Consultant`, `walsh@walshkang.com`, `GPT-4o and o3`, `Selected AI & Systems Projects`, no personal phone number).
2. **Worker Hardening (`worker/index.js` & `index.html` `S` trunk):**
   - Cache raw/decoded MTA payloads per individual `feedKey` (8 feeds max) in `memCache` + `caches.default` so `?feeds=`, `?routes=`, and `?tripId=` cannot fragment caches or evict train feeds, and never cache upstream 5xx outages as `200 { count: 0 }`.
   - Wrap per-feed decoding in try/catch, add upstream `AbortSignal.timeout`, return structured JSON errors with CORS headers on 400/405/502, match `/api/trains` exactly, reject non-`GET`/`HEAD`/`OPTIONS`, map `S` across `123456,ace,bdfm` (`GS`, `FS`, `H`), and fix mis-mapped `TERMINALS` IDs (`G36`, `F14`, `423`).
3. **`trains.js` State & Motion Fixes:**
   - Attach the click handler only to `trains-hit` (removing duplicate `trains-circle` fetch + self-abort race).
   - Flush segment transitions immediately in `reconcileTrains` when `prefers-reduced-motion: reduce` is active, and skip `poll()` while `Plain View` is active.
   - Update or close `#transit-card` cleanly when `Transit Grid` switches to `Off`, a trip leaves the feed, or feeds drop/recover between `Live MTA` and `Scheduled`.
4. **UI Contrast, Mobile HUD & Responsive Collisions (`index.html`, `resume.html`):**
   - Move `resume.html` `@media (prefers-color-scheme: dark)` `.pill-primary { color: #18181B }` after `.pill-primary` so dark `Download PDF ↓` clears `4.5:1` contrast, and raise light-mode inactive `.trunk-pill` contrast above `4.5:1`.
   - Fix `body.plain` header wrapping at `375px` (`flex-wrap: wrap` + clean `.nav-pills`), handle short mobile landscape (`667x375`) and expanded-sheet overlay dismissal, make `#sheet-handle` sticky/keyboard-accessible (`Enter`/`Space`), enforce `>= 44×44px` hit areas on mobile touch controls, prevent `#layer-hud` + `#transit-card` vertical overlap on `720px–768px` laptop heights, and prevent `#hud-nav` CTA clipping at `768px–900px`.
5. **Markdown Export & Zero-JS Parity:**
   - Include `#intro-overview` bio and `#reads-list` in `index.html` `Copy as Markdown` with timed failure feedback; preserve `.org-note`, clean contact separators, and timed error reset in `resume.html` `Copy as Markdown`.
   - Hide JS-only controls (`#btn-layers`, `#btn-plain-view`) until `body.map-ready`, turn `Reads` into an `<a href="#reads-list">` link (enhanced in JS), and align `/resume` vs `/resume.html` canonical URLs on Cloudflare Assets.

### Phase 6 (Completed): Copy Polish, Harness Sync & Skill Reflection
- [x] **Copy & Prose Tightening (`/unslop`, `/no-prose`, `/no-comments`):** Cleaned narrating comments and timer workarounds across `index.html`, `trains.js`, and `scripts/build-gtfs.mjs`, and verified zero AI-slop terms in `index.html`, `resume.html`, and `llms.txt`.
- [x] **State Invariant Hardening (`/create-formal-verification-skill`):** Added `.agents/skills/verify-invariants/` (`SKILL.md` + `scripts/verify-invariants.mjs`) verifying 216 exhaustive `trains.js` corridor/motion/reduced-motion traces and `worker/index.js` per-feed inflight coalescing, 5xx negative-cache exclusion, and stale degraded fallback (mutation-proven).
- [x] **Verification Maintenance (`/maintain-verification-skill` & `/reflect`):** Synced all `verify-walshkang` feature specs and `doctor.mjs` / `verify-agent-surface.mjs`, applied `/reflect` SwiftShader/`window.__map` lessons, and re-ran end-to-end against `wrangler dev`.

### Phase 7 (Completed): Cloudflare Workers Rollout (`www.walshkang.com`)
- [x] Run `npm run deploy` to verify preview URL (`695dc7eb`, `d225a1ad`), then bind `www.walshkang.com` (`33ab75a9`, disabling `workers.dev`).
- [x] Add Cloudflare WAF Rate Limiting on `/api/trains` (`30 req / 10s` per IP -> `429` verified live).
- [x] Cut over `www.walshkang.com` DNS and `walshkang.com/*` `301` redirect to Cloudflare Workers Static Assets, and verify live via `doctor.mjs`, `verify-agent-surface.mjs`, and real browser checks (`0` console errors).
