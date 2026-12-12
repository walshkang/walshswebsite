---
name: verify-walshkang
description: "Verify walshkang.com locally against npm run stage + wrangler dev across all three user surfaces: interactive NYC map/trains/mobile UX, recruiter resume/Plain View/1-page print, and agent/crawler zero-JS HTML/llms.txt/JSON-LD//api/trains contracts."
---

# Verify walshkang.com

Drive the real staged site and Cloudflare Worker proxy locally from three perspectives: **users** (interactive NYC map, curved live subway gliding, hover tooltip, protobuf inspector, draggable mobile sheet), **recruiters** (`Text view`, `Copy as Markdown`, `resume.html`, 1-page `@media print`, `Download PDF ↓`), and **agents** (zero-JS DOM order, JSON-LD, `llms.txt`, `robots.txt`, `/api/trains`).

Read [`features/README.md`](./features/README.md) first, then pick the matching feature file(s) before running a verification pass.

## Launch

Stage `_site/` cleanly and start an isolated `wrangler dev` instance on a verification port (use `8791` rather than colliding with a user's `8787` dev server):

```bash
npm run stage && npx wrangler dev --port 8791 --ip 127.0.0.1
```

Wait until stdout logs:

```text
[wrangler:info] Ready on http://127.0.0.1:8791
```

Ready means both static `_site/` assets and the `/api/trains` Worker are listening on `http://127.0.0.1:8791`.

**Isolation rules:**
- Never run `npm run stage` concurrently from two agents in the same worktree because `_site/` is shared. Use `Workspace: "branch"` or `"share"` if running parallel changes.
- Always pass an isolated `--port` (e.g. `8791`) and never attach to an existing server on `:8787` that this run did not start.

## Doctor

Run this read-only check before driving any browser or API assertions:

```bash
node .agents/skills/verify-walshkang/scripts/doctor.mjs --url http://127.0.0.1:8791
```

It verifies that `_site/` contains all required staged assets (`index.html`, `resume.html`, `trains.js`, `llms.txt`, `robots.txt`, `Walsh-Kang-Resume.pdf`, `data/*`), direct HTTP `200` (no `307` redirects) on public routes including `/`, `/resume`, and `/resume.html`, HTTP `404` on excluded repo files (`/engine.bin`, `/package.json`, `/worker/index.js`, `/legacy/HeroPM.tsx`), and live JSON HTTP `200` on `/api/trains?feeds=l`. Exit code `0` means the instance is ready to drive.

## Drive

Run the automated agent/print check and the interactive browser journeys listed in [`features/`](./features/README.md):

1. **Agent, Zero-JS, Print PDF, and Worker API surface:**
   ```bash
   node .agents/skills/verify-walshkang/scripts/verify-agent-surface.mjs \
     --url http://127.0.0.1:8791 \
     --out <EVIDENCE_DIR>
   ```
2. **Interactive User & Recruiter browser flows (`browser` subagent, `Model: "flash"`):**
   - Drive the journeys in [`features/map-trains.md`](./features/map-trains.md), [`features/mobile-sheet.md`](./features/mobile-sheet.md), and [`features/recruiter-resume.md`](./features/recruiter-resume.md) against `http://127.0.0.1:8791`.
   - Use visible labels, `aria-label` attributes, and role handles (`Walsh Kang — return to overview`, `Experience`, `Layers`, `Reset`, `← All`, `Text view`, `← Map`, `Copy as Markdown`, `Reads`, `Close train card`) instead of raw pixel guesses wherever DOM handles exist.
   - For headless SwiftShader Playwright checks querying MapLibre (`window.__map.getLayer`, `window.__map.queryRenderedFeatures`), use interval polling (`{ polling: 250 }`) rather than `polling: "raf"` to avoid GPU `ReadPixels` stalls.
   - Always assert target elements exist, are visible (`width > 0 && height > 0`), and contain non-empty data before checking non-overlap or contrast.

## Evidence

Store all proof artifacts outside tracked repository directories—under `<Artifact Directory Path>/verify-walshkang/` (or `/tmp/verify-walshkang-<run-id>/` when running standalone):

- `agent-surface-report.json`: structured results covering zero-JS DOM offsets, JSON-LD `@graph`, `llms.txt`, `Walsh-Kang-Resume.pdf`, `mta-segments.json` hit rate, and `/api/trains?tripId=...&route=...` protobuf decode.
- `resume-print-preview.pdf`: generated headless Chrome `@media print` PDF proving single-page Letter layout (`1` page).
- Browser screenshots from `BROWSER_HOST_FACTS` (`latest_screenshot` / copied evidence PNGs) showing both action and resulting state across desktop map + hover/inspector + `Layers`, `Text view`, `resume.html`, and mobile `375x812`.
- **Mock/stand-in honesty:** Local `wrangler dev` hits real upstream MTA `nyct-v2` feeds over the local network rather than Cloudflare's global edge `caches.default` POPs; note that distinction when reporting results.

## Cleanup

Tear down only the specific server process/task started for this run—never kill by process name (`pkill wrangler` or `killall node`):

- In Antigravity daemon runs: call `manage_task` with `Action: "kill"` and the run's `TaskId`.
- In shell runs with an explicit PID: `kill "$SERVER_PID"` and wait for exit.

After cleanup, verify the evidence directory still exists and holds `agent-surface-report.json`, `resume-print-preview.pdf`, and browser screenshots, and confirm `git status` shows zero unintended scratch files inside the repo.

## Helpers

- `scripts/doctor.mjs`: executable Node script (`node .agents/skills/verify-walshkang/scripts/doctor.mjs --url http://127.0.0.1:8791`).
- `scripts/verify-agent-surface.mjs`: executable Node script (`node .agents/skills/verify-walshkang/scripts/verify-agent-surface.mjs --url http://127.0.0.1:8791 --out <EVIDENCE_DIR>`).

Run `/maintain-verification-skill` when adding routes, changing `index.html` / `resume.html` IDs, or modifying `/api/trains` parameters.
